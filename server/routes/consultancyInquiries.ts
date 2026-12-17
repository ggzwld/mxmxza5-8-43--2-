import type { RequestHandler } from "express";
import { createHmac } from "node:crypto";
import { z } from "zod";

const inquirySchema = z.object({
  fullName: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  hotelName: z.string().trim().min(1).max(160),
  focus: z.enum([
    "Team workflows and follow-through",
    "Financial record organization",
    "Guest-service digital journeys",
    "I am still exploring",
  ]),
  message: z.string().trim().max(2000).optional().default(""),
  website: z.string().max(500).optional().default(""),
});

const getConfiguration = () => {
  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) throw new Error("Consultancy enquiry storage is not configured");
  return { supabaseUrl: supabaseUrl.replace(/\/$/, ""), serviceRoleKey };
};

export const submitConsultancyInquiry: RequestHandler = async (request, response) => {
  response.setHeader("Cache-Control", "private, no-store");

  const originHeader = request.get("origin");
  const hostHeader = request.get("host");
  try {
    if (!originHeader || !hostHeader) return response.status(403).json({ error: "This enquiry could not be submitted from this site." });
    const origin = new URL(originHeader);
    if (!["http:", "https:"].includes(origin.protocol) || origin.host.toLowerCase() !== hostHeader.toLowerCase()) {
      return response.status(403).json({ error: "This enquiry could not be submitted from this site." });
    }
  } catch {
    return response.status(403).json({ error: "This enquiry could not be submitted from this site." });
  }

  const parsed = inquirySchema.safeParse(request.body);
  if (!parsed.success) return response.status(400).json({ error: "Check the required fields and try again." });
  if (parsed.data.website) return response.status(202).json({ ok: true });

  try {
    const { supabaseUrl, serviceRoleKey } = getConfiguration();
    const forwardedAddress = request.headers["x-vercel-forwarded-for"] || request.headers["x-nf-client-connection-ip"];
    const clientAddress = (Array.isArray(forwardedAddress) ? forwardedAddress[0] : forwardedAddress)?.split(",")[0]?.trim() || request.ip || request.socket.remoteAddress || "unknown";
    const rateLimitKey = createHmac("sha256", serviceRoleKey).update(clientAddress).digest("hex");
    const rateLimitResponse = await fetch(`${supabaseUrl}/rest/v1/rpc/consume_consultancy_inquiry_rate_limit`, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ target_rate_limit_key: rateLimitKey }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!rateLimitResponse.ok) throw new Error("Unable to check consultancy enquiry rate limit");
    if (!await rateLimitResponse.json()) {
      response.setHeader("Retry-After", "3600");
      return response.status(429).json({ error: "Too many requests. Please try again later." });
    }

    const result = await fetch(`${supabaseUrl}/rest/v1/consultancy_inquiries`, {
      method: "POST",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        "content-type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        full_name: parsed.data.fullName,
        email: parsed.data.email,
        hotel_name: parsed.data.hotelName,
        focus_area: parsed.data.focus,
        message: parsed.data.message || null,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!result.ok) throw new Error("Unable to store consultancy enquiry");
    return response.status(201).json({ ok: true });
  } catch {
    return response.status(503).json({ error: "We could not submit your request right now. Please try again later." });
  }
};
