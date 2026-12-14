import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Check,
  ClipboardCheck,
  Compass,
  Layers3,
  MenuSquare,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

const focusOptions = [
  "Team workflows and follow-through",
  "Financial record organization",
  "Guest-service digital journeys",
  "I am still exploring",
] as const;

const serviceAreas = [
  {
    icon: Workflow,
    number: "01",
    title: "Team workflows",
    description: "Bring tasks, service issues, checklists, and evidence into a clearer process with named owners and agreed follow-through.",
    note: "Built around selected task and issue workflows",
  },
  {
    icon: BookOpenCheck,
    number: "02",
    title: "Financial records",
    description: "Organize invoices, expenses, contacts, and related records in a shared digital workspace your team can review.",
    note: "Record organization—not accounting or tax advice",
  },
  {
    icon: MenuSquare,
    number: "03",
    title: "Guest-service journeys",
    description: "Assess whether digital menu, direct booking, or event flows fit the way your property serves its guests today.",
    note: "Scope depends on workflow and readiness review",
  },
];

const deliverySteps = [
  {
    number: "01",
    title: "Discover",
    description: "Choose one important process. We map the people, handoffs, records, friction points, and the outcome that matters to you.",
  },
  {
    number: "02",
    title: "Design the fit",
    description: "Agree what should change, what the platform can support today, who needs access, and how progress will be assessed.",
  },
  {
    number: "03",
    title: "Set up and train",
    description: "Configure the selected workflow, prepare roles and records, and help the named team members get comfortable using it.",
  },
  {
    number: "04",
    title: "Review and refine",
    description: "Review adoption and agreed evidence together. Decide what to improve next—without pretending that software replaces judgment.",
  },
];

const measures = [
  "Time from issue raised to acknowledgment or closure",
  "Tasks completed by their agreed due date",
  "Completeness of required records or evidence",
  "Time needed to prepare an owner update",
];

const ConsultancyLandingPage = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    hotelName: "",
    focus: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = "Hotel Operations Consultancy | Special Hospitality Solutions";
    if (description) {
      description.content = "Practical hotel operations consultancy with digital solutions for selected team, financial-record, and guest-service workflows.";
    }
    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) description.content = previousDescription;
    };
  }, []);

  const updateForm = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (status === "error") setStatus("idle");
  };

  const submitDiscoveryRequest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/consultancy-inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json().catch(() => null) as { error?: string } | null;
      if (!response.ok) throw new Error(result?.error || "We could not submit your request. Please try again.");
      setStatus("success");
      setForm({ fullName: "", email: "", hotelName: "", focus: "", message: "", website: "" });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "We could not submit your request. Please try again.");
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f5ef] text-[#18352f]">
      <header className="sticky top-0 z-40 border-b border-[#18352f]/10 bg-[#f7f5ef]/95 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="Special Hospitality Solutions home">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#18352f] text-[#e8b76b]">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold tracking-[0.08em]">SPECIAL</span>
              <span className="block text-[10px] uppercase tracking-[0.17em] text-[#18352f]/65">Hospitality Solutions</span>
            </span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a className="transition-colors hover:text-[#a86c2c]" href="#approach">Our approach</a>
            <a className="transition-colors hover:text-[#a86c2c]" href="#services">What we work on</a>
            <a className="transition-colors hover:text-[#a86c2c]" href="#process">How it works</a>
          </nav>
          <a href="#discovery" className="inline-flex items-center gap-2 rounded-full bg-[#18352f] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#285348] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b67c3e] focus-visible:ring-offset-2">
            Start a conversation <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <main>
        <section id="top" className="relative isolate overflow-hidden bg-[#18352f] text-white">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_8%_16%,rgba(190,143,83,0.20),transparent_40%),linear-gradient(120deg,#18352f_0%,#20473e_58%,#18352f_100%)]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.04fr_.96fr] lg:gap-16 lg:py-24">
            <div className="max-w-2xl">
              <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#e8b76b]"><span className="h-px w-9 bg-[#e8b76b]" />Hotel operations consultancy</p>
              <h1 className="font-serif text-[clamp(2.8rem,6.2vw,5.4rem)] leading-[0.98] tracking-[-0.045em]">Better-run hotels begin with <span className="text-[#e8b76b]">clearer ways of working.</span></h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-white/75 sm:text-xl">We help hotel teams improve selected guest-service, team, and financial-record workflows—with practical consulting, thoughtful setup, and digital solutions shaped around the work.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#discovery" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#e8b76b] px-7 text-sm font-semibold text-[#18352f] transition-colors hover:bg-[#f0c985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#18352f]">Request a discovery conversation <ArrowRight className="h-4 w-4" /></a>
                <a href="#approach" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/20 px-7 text-sm font-medium text-white transition-colors hover:bg-white/10">Explore our approach <ArrowDown className="h-4 w-4" /></a>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-xs uppercase tracking-[0.12em] text-white/55">
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-[#e8b76b]" />A defined scope</span>
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-[#e8b76b]" />Human-led implementation</span>
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-[#e8b76b]" />Evidence before promises</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[610px] lg:ml-auto">
              <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full border border-[#e8b76b]/35 sm:-left-8 sm:-top-8 sm:h-40 sm:w-40" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 p-2 shadow-2xl shadow-black/25">
                <img src="/images/hospitality-operations.jpg" alt="A thoughtfully designed hotel reception, representing the guest and team experience behind hotel operations." className="h-[390px] w-full rounded-[1.5rem] object-cover object-center sm:h-[500px]" fetchPriority="high" />
                <div className="absolute inset-x-2 bottom-2 rounded-b-[1.5rem] bg-gradient-to-t from-[#102820]/95 via-[#102820]/65 to-transparent px-6 pb-6 pt-24 sm:px-8 sm:pb-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e8b76b]">A practical partnership</p>
                  <p className="mt-2 max-w-sm font-serif text-2xl leading-tight text-white sm:text-3xl">Good service depends on the work behind it.</p>
                </div>
              </div>
              <div className="absolute -bottom-7 left-4 right-4 rounded-2xl border border-[#18352f]/10 bg-[#fbfaf6] p-4 text-[#18352f] shadow-xl sm:-bottom-9 sm:left-10 sm:right-10 sm:p-5">
                <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#18352f]/55 sm:text-xs">
                  <span>From first conversation</span><span className="h-px flex-1 bg-[#18352f]/15" /><span>To better practice</span>
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2 text-center text-[10px] font-medium sm:text-xs">
                  {["Discover", "Design", "Set up", "Review"].map((step, index) => <div key={step} className="flex flex-col items-center gap-2"><span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs ${index === 0 ? "bg-[#18352f] text-[#e8b76b]" : "bg-[#18352f]/7 text-[#18352f]/65"}`}>{index + 1}</span>{step}</div>)}
                </div>
              </div>
            </div>
          </div>
          <div className="mx-auto max-w-7xl px-5 pb-6 sm:px-8 sm:pb-9"><p className="text-[10px] leading-5 text-white/45">Image for illustration. No client results or performance figures are implied.</p></div>
        </section>

        <section id="approach" className="scroll-mt-24 px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-36">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a86c2c]">Consultancy first. Technology in service of the work.</p>
              <h2 className="mt-5 max-w-lg font-serif text-4xl leading-[1.08] tracking-[-0.035em] sm:text-5xl">Not another tool to figure out alone.</h2>
            </div>
            <div className="max-w-2xl">
              <p className="text-lg leading-8 text-[#18352f]/75">We start with how your hotel actually operates—not a software demo or a promise that one platform can run everything. Together, we identify a process worth improving, make the responsibilities clear, and decide whether digital tools can make the work easier to coordinate and review.</p>
              <p className="mt-5 text-base leading-7 text-[#18352f]/65">Our role is to assess, configure, train, and review the agreed scope. Your hotel keeps its operating decisions and professional responsibilities unless something different is explicitly agreed.</p>
              <div className="mt-8 grid gap-4 border-t border-[#18352f]/15 pt-7 sm:grid-cols-3">
                <div><p className="font-serif text-2xl">People</p><p className="mt-2 text-sm leading-6 text-[#18352f]/60">The team and handoffs at the heart of each process.</p></div>
                <div><p className="font-serif text-2xl">Practice</p><p className="mt-2 text-sm leading-6 text-[#18352f]/60">A clear, agreed way to handle the work.</p></div>
                <div><p className="font-serif text-2xl">Digital</p><p className="mt-2 text-sm leading-6 text-[#18352f]/60">Tools chosen to support—not dictate—the process.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-24 bg-[#ebe9df] px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a86c2c]">Where we can begin</p>
                <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.035em] sm:text-5xl">Focused support for the work that matters.</h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-[#18352f]/65">We agree the scope after discovery. Not every module suits every property, and we only include workflows that are verified for the intended use.</p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {serviceAreas.map(({ icon: Icon, number, title, description, note }) => (
                <article key={number} className="flex min-h-[340px] flex-col rounded-2xl border border-[#18352f]/10 bg-[#f7f5ef] p-7 sm:p-8">
                  <div className="flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#18352f] text-[#e8b76b]"><Icon className="h-5 w-5" /></span><span className="text-xs font-semibold tracking-[0.18em] text-[#18352f]/35">{number}</span></div>
                  <h3 className="mt-8 font-serif text-2xl">{title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[#18352f]/70">{description}</p>
                  <p className="mt-7 border-t border-[#18352f]/10 pt-4 text-xs leading-5 text-[#a86c2c]">{note}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 flex items-start gap-2 text-xs leading-5 text-[#18352f]/55"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#a86c2c]" />We do not present sample dashboards as live results or claim to replace a property-management system, accounting professional, tax adviser, or hotel operator.</p>
          </div>
        </section>

        <section id="process" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a86c2c]">A clear path from idea to adoption</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.035em] sm:text-5xl">Start small. Make the change usable.</h2>
              <p className="mt-5 text-base leading-7 text-[#18352f]/65">A defined first engagement gives both sides a practical way to test the fit before expanding the scope.</p>
            </div>
            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {deliverySteps.map((step) => <article key={step.number} className="border-t border-[#18352f]/20 pt-5"><p className="text-xs font-semibold tracking-[0.18em] text-[#a86c2c]">STEP {step.number}</p><h3 className="mt-5 font-serif text-2xl">{step.title}</h3><p className="mt-3 text-sm leading-7 text-[#18352f]/65">{step.description}</p></article>)}
            </div>
            <div className="mt-14 grid overflow-hidden rounded-3xl bg-[#18352f] text-white lg:grid-cols-[.86fr_1.14fr]">
              <div className="p-7 sm:p-10 lg:p-12">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#e8b76b]">Measured with care</p>
                <h3 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">Useful evidence, not vanity metrics.</h3>
                <p className="mt-5 text-sm leading-7 text-white/65">Before setup, we agree a baseline and one or two measures that can be verified from the records available. An observed change is not automatically proof of cause.</p>
              </div>
              <div className="grid gap-px bg-white/10 sm:grid-cols-2">
                {measures.map((measure) => <div key={measure} className="flex items-start gap-3 bg-[#18352f] p-6 sm:p-8"><ClipboardCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#e8b76b]" /><p className="text-sm leading-6 text-white/80">{measure}</p></div>)}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#dfd9c9] px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a86c2c]">The first step is a conversation</p>
              <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight tracking-[-0.035em] sm:text-5xl">Bring us one operational challenge.</h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-[#18352f]/70">Tell us what feels harder than it should. We’ll use the first conversation to understand the context, explore fit, and identify a sensible next step—without assuming a full transformation is the answer.</p>
              <div className="mt-8 space-y-4 text-sm text-[#18352f]/75">
                <p className="flex items-start gap-3"><Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#a86c2c]" />A specific process to explore</p>
                <p className="flex items-start gap-3"><Layers3 className="mt-0.5 h-5 w-5 shrink-0 text-[#a86c2c]" />A realistic view of platform fit</p>
                <p className="flex items-start gap-3"><MessageSquareText className="mt-0.5 h-5 w-5 shrink-0 text-[#a86c2c]" />A clear next step, if there is a fit</p>
              </div>
            </div>
            <div id="discovery" className="scroll-mt-28 rounded-3xl bg-[#fbfaf6] p-6 shadow-xl shadow-[#18352f]/10 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#a86c2c]">Discovery enquiry</p>
              <h3 className="mt-3 font-serif text-3xl">Let’s start with your hotel.</h3>
              {status === "success" ? (
                <div role="status" className="mt-7 rounded-2xl border border-[#315e4e]/20 bg-[#315e4e]/8 p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#315e4e] text-white"><Check className="h-5 w-5" /></div>
                  <p className="mt-4 font-semibold">Your discovery request has been recorded.</p>
                  <p className="mt-2 text-sm leading-6 text-[#18352f]/65">Thank you for sharing a little about your hotel and what you would like to improve.</p>
                  <button type="button" onClick={() => setStatus("idle")} className="mt-5 text-sm font-semibold text-[#a86c2c] underline underline-offset-4">Send another enquiry</button>
                </div>
              ) : (
                <form className="mt-7 space-y-5" onSubmit={submitDiscoveryRequest}>
                  <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => updateForm("website", event.target.value)} /></div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block text-sm font-medium">Your name <span className="text-[#a86c2c]">*</span><input required maxLength={120} autoComplete="name" value={form.fullName} onChange={(event) => updateForm("fullName", event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-[#18352f]/15 bg-white px-4 text-base outline-none transition focus:border-[#a86c2c] focus:ring-2 focus:ring-[#a86c2c]/20" /></label>
                    <label className="block text-sm font-medium">Work email <span className="text-[#a86c2c]">*</span><input required type="email" maxLength={254} autoComplete="email" value={form.email} onChange={(event) => updateForm("email", event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-[#18352f]/15 bg-white px-4 text-base outline-none transition focus:border-[#a86c2c] focus:ring-2 focus:ring-[#a86c2c]/20" /></label>
                  </div>
                  <label className="block text-sm font-medium">Hotel or property name <span className="text-[#a86c2c]">*</span><input required maxLength={160} autoComplete="organization" value={form.hotelName} onChange={(event) => updateForm("hotelName", event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-[#18352f]/15 bg-white px-4 text-base outline-none transition focus:border-[#a86c2c] focus:ring-2 focus:ring-[#a86c2c]/20" /></label>
                  <label className="block text-sm font-medium">What would you like to explore?<select required value={form.focus} onChange={(event) => updateForm("focus", event.target.value)} className="mt-2 h-12 w-full rounded-xl border border-[#18352f]/15 bg-white px-4 text-base outline-none transition focus:border-[#a86c2c] focus:ring-2 focus:ring-[#a86c2c]/20"><option value="" disabled>Select an area</option>{focusOptions.map((option) => <option key={option} value={option}>{option}</option>)}</select></label>
                  <label className="block text-sm font-medium">A little context <span className="font-normal text-[#18352f]/45">(optional)</span><textarea maxLength={2000} rows={4} value={form.message} onChange={(event) => updateForm("message", event.target.value)} placeholder="What is happening today, and what would you like to be easier?" className="mt-2 w-full resize-y rounded-xl border border-[#18352f]/15 bg-white px-4 py-3 text-base outline-none transition placeholder:text-[#18352f]/35 focus:border-[#a86c2c] focus:ring-2 focus:ring-[#a86c2c]/20" /></label>
                  <p className="text-xs leading-5 text-[#18352f]/55">Please do not include guest information or sensitive personal, financial, or payment details. Your details will be used to review and respond to this enquiry. See our <Link to="/privacy" className="underline underline-offset-2 hover:text-[#a86c2c]">privacy notice</Link>.</p>
                  {status === "error" && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">{errorMessage}</p>}
                  <button type="submit" disabled={status === "sending"} className="flex min-h-[3.25rem] w-full items-center justify-center gap-2 rounded-full bg-[#18352f] px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#285348] disabled:cursor-wait disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a86c2c] focus-visible:ring-offset-2">{status === "sending" ? "Submitting request…" : "Request a discovery conversation"}<ArrowRight className="h-4 w-4" /></button>
                </form>
              )}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#a86c2c]">Good to know</p>
            <h2 className="mt-4 text-center font-serif text-4xl tracking-[-0.035em]">A clear offer starts with clear boundaries.</h2>
            <div className="mt-10 divide-y divide-[#18352f]/15 border-y border-[#18352f]/15">
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden">Do you take over day-to-day hotel management?<span className="text-xl text-[#a86c2c] transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-[#18352f]/65">No. The initial offer is consultancy, implementation, and bounded review for selected workflows. Any delegated operational responsibility would require a separate, explicit agreement and the people and controls to support it.</p>
              </details>
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden">Will the platform replace our PMS or accounting adviser?<span className="text-xl text-[#a86c2c] transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-[#18352f]/65">No. We assess whether current digital workflows fit the process you want to improve. The platform is not presented as a full PMS, channel manager, statutory accounting service, or source of tax advice.</p>
              </details>
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:hidden">How is the work scoped and priced?<span className="text-xl text-[#a86c2c] transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-[#18352f]/65">The discovery conversation helps identify the process and dependencies. Any next step should set out the deliverables, responsibilities, timing, platform access, support boundaries, and professional-service fees before work begins.</p>
              </details>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#142d28] px-5 py-10 text-white sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.08em]">SPECIAL HOSPITALITY SOLUTIONS</p>
            <p className="mt-2 max-w-md text-xs leading-5 text-white/55">Hotel operations consultancy providing digital solutions to improve selected operating processes.</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/65">
            <a href="#services" className="hover:text-white">Services</a><a href="#process" className="hover:text-white">How it works</a><a href="#discovery" className="hover:text-white">Contact</a><Link to="/privacy" className="hover:text-white">Privacy</Link><Link to="/" className="hover:text-white">Guest experience</Link>
          </nav>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-5 text-[11px] text-white/40">© {new Date().getFullYear()} Special Hospitality Solutions</div>
      </footer>
    </div>
  );
};

export default ConsultancyLandingPage;
