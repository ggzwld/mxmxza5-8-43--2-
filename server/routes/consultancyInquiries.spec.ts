import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { submitConsultancyInquiry } from "./consultancyInquiries.js";

const validInquiry = {
  fullName: "Taylor Morgan",
  email: "taylor@example.test",
  hotelName: "Garden House Hotel",
  focus: "Team workflows and follow-through",
  message: "We want to improve how service issues are assigned.",
  website: "",
};

const jsonResponse = (body: unknown, status = 201) => new Response(JSON.stringify(body), { status });

const invoke = async (body: unknown, origin = "https://hotel.example.test", host = "hotel.example.test") => {
  const result = { statusCode: 200, body: null as unknown, headers: {} as Record<string, string> };
  const response = {
    setHeader(name: string, value: string) { result.headers[name] = value; return this; },
    status(code: number) { result.statusCode = code; return this; },
    json(value: unknown) { result.body = value; return this; },
  };
  const request = {
    body,
    headers: { "x-vercel-forwarded-for": "203.0.113.5" },
    ip: "203.0.113.5",
    socket: { remoteAddress: "203.0.113.5" },
    get(name: string) {
      if (name.toLowerCase() === "origin") return origin;
      if (name.toLowerCase() === "host") return host;
      return undefined;
    },
  };
  await submitConsultancyInquiry(request as never, response as never, (() => undefined) as never);
  return result;
};

describe("submitConsultancyInquiry", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_SUPABASE_URL", "https://supabase.example.test");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "service-role-key");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("stores a valid same-origin inquiry after checking its shared rate limit", async () => {
    const fetchMock = vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
      if (String(input).endsWith("/rpc/consume_consultancy_inquiry_rate_limit")) {
        expect(init?.method).toBe("POST");
        expect(init?.headers).toMatchObject({ apikey: "service-role-key" });
        expect(JSON.parse(String(init?.body)).target_rate_limit_key).toMatch(/^[a-f0-9]{64}$/);
        return jsonResponse(true);
      }
      expect(String(input)).toBe("https://supabase.example.test/rest/v1/consultancy_inquiries");
      expect(init?.method).toBe("POST");
      expect(init?.headers).toMatchObject({ Prefer: "return=minimal" });
      expect(JSON.parse(String(init?.body))).toEqual({
        full_name: validInquiry.fullName,
        email: validInquiry.email,
        hotel_name: validInquiry.hotelName,
        focus_area: validInquiry.focus,
        message: validInquiry.message,
      });
      return jsonResponse(null);
    });
    vi.stubGlobal("fetch", fetchMock);

    const result = await invoke(validInquiry);

    expect(result.statusCode).toBe(201);
    expect(result.body).toEqual({ ok: true });
    expect(result.headers["Cache-Control"]).toBe("private, no-store");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("rejects submissions after the shared rate limit is reached", async () => {
    const fetchMock = vi.fn(async () => jsonResponse(false));
    vi.stubGlobal("fetch", fetchMock);

    const result = await invoke(validInquiry);

    expect(result.statusCode).toBe(429);
    expect(result.headers["Retry-After"]).toBe("3600");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("fails closed when the shared rate-limit check is unavailable", async () => {
    const fetchMock = vi.fn(async () => new Response(null, { status: 503 }));
    vi.stubGlobal("fetch", fetchMock);

    const result = await invoke(validInquiry);

    expect(result.statusCode).toBe(503);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("rejects invalid input before storing it", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const result = await invoke({ ...validInquiry, email: "not-an-email" });

    expect(result.statusCode).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects requests from a different origin", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const result = await invoke(validInquiry, "https://attacker.example.test");

    expect(result.statusCode).toBe(403);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("silently accepts the honeypot without storing it", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const result = await invoke({ ...validInquiry, website: "spam" });

    expect(result.statusCode).toBe(202);
    expect(result.body).toEqual({ ok: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
