"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Copy } from "lucide-react";
import { EVENT_TYPES, SERVICES, validateEventStep, type Errors, type EventInquiry } from "@/lib/inquiry";
import { Field } from "./Field";

type VenueOption = { slug: string; name: string };

const STEPS = ["Your organisation", "Your event", "Requirements"] as const;

const empty: EventInquiry = {
  kind: "event",
  organization: "",
  contactName: "",
  email: "",
  phone: "",
  eventType: "",
  attendees: "",
  venue: "",
  date: "",
  flexibleDates: false,
  duration: "",
  services: [],
  requirements: "",
  consent: false,
  website: "",
};

type Result = { state: "sent"; reference: string } | { state: "not-configured" } | { state: "error"; message: string };

export function InquiryForm({ venues }: { venues: VenueOption[] }) {
  const params = useSearchParams();
  const [d, setD] = useState<EventInquiry>(() => {
    const v = params.get("venue");
    return { ...empty, venue: v && venues.some((x) => x.slug === v) ? v : "" };
  });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof EventInquiry>(k: K, v: EventInquiry[K]) => {
    setD((p) => ({ ...p, [k]: v }));
    if (errors[k as string]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  useEffect(() => {
    panelRef.current?.querySelector<HTMLElement>("input,select,textarea")?.focus({ preventScroll: true });
  }, [step]);

  const next = () => {
    const e = validateEventStep(d, step);
    setErrors(e);
    if (Object.keys(e).length) {
      panelRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    setStep((s) => s + 1);
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (step < STEPS.length - 1) return next();
    const e = validateEventStep(d, step);
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.delivered) setResult({ state: "sent", reference: json.reference });
      else if (json.notConfigured) setResult({ state: "not-configured" });
      else if (json.errors) {
        setErrors(json.errors);
        setStep(0);
      } else setResult({ state: "error", message: json.error ?? "Something went wrong. Please try again." });
    } catch {
      setResult({ state: "error", message: "We couldn't reach the server. Please check your connection and try again." });
    } finally {
      setBusy(false);
    }
  };

  const summary = () =>
    [
      `Event inquiry — Kigali Convention Centre`,
      `Organisation: ${d.organization}`,
      `Contact: ${d.contactName} · ${d.email} · ${d.phone}`,
      `Event type: ${d.eventType}`,
      `Expected attendees: ${d.attendees}`,
      `Preferred venue: ${venues.find((v) => v.slug === d.venue)?.name ?? "Open to recommendations"}`,
      `Proposed date: ${d.date}${d.flexibleDates ? " (flexible)" : ""}`,
      `Duration: ${d.duration}`,
      `Services: ${d.services.join(", ") || "—"}`,
      `Additional requirements: ${d.requirements || "—"}`,
    ].join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard unavailable */
    }
  };

  if (result) {
    return (
      <div className="border border-ivory/15 p-8 md:p-12" role="status" aria-live="polite">
        {result.state === "sent" && (
          <>
            <Check className="size-10 text-champagne" strokeWidth={1} aria-hidden />
            <h3 className="display-md mt-6">Thank you — your inquiry has been received.</h3>
            <p className="lede mt-6 text-ivory/75">
              Your reference is <strong className="font-medium text-ivory">{result.reference}</strong>. This is a request for a proposal, not a
              confirmed booking. The KCC events team will review availability and your requirements and contact you at {d.email}.
            </p>
          </>
        )}
        {result.state === "not-configured" && (
          <>
            <p className="eyebrow text-champagne">Not sent</p>
            <h3 className="display-md mt-6">Your inquiry is ready — but online delivery isn&rsquo;t connected yet.</h3>
            <p className="lede mt-6 text-ivory/75">
              This website&rsquo;s inquiry service is still being configured, so nothing has been sent and no booking has been made. Copy your
              details below to share them with the KCC events team directly.
            </p>
            <pre className="mt-8 max-h-64 overflow-auto whitespace-pre-wrap border-l border-champagne/50 pl-5 font-sans text-sm text-ivory/70">{summary()}</pre>
            <button type="button" onClick={copy} className="eyebrow mt-8 inline-flex items-center gap-3 bg-ivory px-6 py-4 text-ink transition-colors hover:bg-cream">
              {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" strokeWidth={1.25} aria-hidden />}
              {copied ? "Copied" : "Copy inquiry details"}
            </button>
          </>
        )}
        {result.state === "error" && (
          <>
            <p className="eyebrow text-clay">Not sent</p>
            <h3 className="display-md mt-6">{result.message}</h3>
          </>
        )}
        <button type="button" onClick={() => setResult(null)} className="eyebrow link-line mt-10 block pb-1 text-ivory/70">
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate aria-describedby="inquiry-note">
      {/* Progress */}
      <ol className="mb-12 grid grid-cols-3 gap-3" aria-label="Inquiry progress">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined}>
            <span className={`block h-px transition-colors duration-700 ${i <= step ? "bg-champagne" : "bg-ivory/15"}`} />
            <span className={`eyebrow mt-3 block !text-[0.6rem] ${i === step ? "text-ivory" : "text-ivory/40"}`}>
              {String(i + 1).padStart(2, "0")} <span className="hidden sm:inline">· {s}</span>
            </span>
          </li>
        ))}
      </ol>

      <div className="absolute -left-[9999px]" aria-hidden>
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={d.website} onChange={(e) => set("website", e.target.value)} />
        </label>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          ref={panelRef}
          initial={reduce ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? undefined : { opacity: 0, x: -24 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-x-10 gap-y-9 md:grid-cols-2"
        >
          {step === 0 && (
            <>
              <Field label="Organisation" error={errors.organization} className="md:col-span-2">
                {(p) => <input {...p} className="field" autoComplete="organization" value={d.organization} onChange={(e) => set("organization", e.target.value)} />}
              </Field>
              <Field label="Contact person" error={errors.contactName}>
                {(p) => <input {...p} className="field" autoComplete="name" value={d.contactName} onChange={(e) => set("contactName", e.target.value)} />}
              </Field>
              <Field label="Email" error={errors.email}>
                {(p) => <input {...p} type="email" className="field" autoComplete="email" value={d.email} onChange={(e) => set("email", e.target.value)} />}
              </Field>
              <Field label="Telephone" error={errors.phone} hint="Include your country code, e.g. +250">
                {(p) => <input {...p} type="tel" className="field" autoComplete="tel" value={d.phone} onChange={(e) => set("phone", e.target.value)} />}
              </Field>
            </>
          )}
          {step === 1 && (
            <>
              <Field label="Event type" error={errors.eventType}>
                {(p) => (
                  <select {...p} className="field" value={d.eventType} onChange={(e) => set("eventType", e.target.value)}>
                    <option value="">Select…</option>
                    {EVENT_TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                )}
              </Field>
              <Field label="Expected attendees" error={errors.attendees}>
                {(p) => <input {...p} type="number" inputMode="numeric" min={1} className="field" value={d.attendees} onChange={(e) => set("attendees", e.target.value)} />}
              </Field>
              <Field label="Preferred venue" optional>
                {(p) => (
                  <select {...p} className="field" value={d.venue} onChange={(e) => set("venue", e.target.value)}>
                    <option value="">Open to recommendations</option>
                    {venues.map((v) => (
                      <option key={v.slug} value={v.slug}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                )}
              </Field>
              <Field label="Duration" error={errors.duration}>
                {(p) => (
                  <select {...p} className="field" value={d.duration} onChange={(e) => set("duration", e.target.value)}>
                    <option value="">Select…</option>
                    {["Half day", "1 day", "2 days", "3 days", "4–5 days", "More than 5 days"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                )}
              </Field>
              <Field label="Proposed date" error={errors.date}>
                {(p) => <input {...p} type="date" className="field [color-scheme:dark]" value={d.date} onChange={(e) => set("date", e.target.value)} />}
              </Field>
              <label className="flex items-center gap-3 self-end pb-3 text-sm text-ivory/80">
                <input type="checkbox" checked={d.flexibleDates} onChange={(e) => set("flexibleDates", e.target.checked)} className="size-4 accent-[var(--color-champagne)]" />
                My dates are flexible
              </label>
            </>
          )}
          {step === 2 && (
            <>
              <fieldset className="md:col-span-2">
                <legend className="eyebrow opacity-80">Required services</legend>
                <div className="mt-5 flex flex-wrap gap-2">
                  {SERVICES.map((s) => {
                    const on = d.services.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={on}
                        onClick={() => set("services", on ? d.services.filter((x) => x !== s) : [...d.services, s])}
                        className={`inline-flex items-center gap-2 border px-4 py-2.5 text-sm transition-colors ${on ? "border-champagne bg-champagne text-ink" : "border-ivory/25 hover:border-ivory/60"}`}
                      >
                        {on && <Check className="size-3.5" aria-hidden />}
                        {s}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <Field label="Additional requirements" optional error={errors.requirements} className="md:col-span-2">
                {(p) => (
                  <textarea
                    {...p}
                    rows={5}
                    className="field resize-y"
                    placeholder="Programme outline, layouts, VIP attendance, accessibility needs…"
                    value={d.requirements}
                    onChange={(e) => set("requirements", e.target.value)}
                  />
                )}
              </Field>
              <div className="md:col-span-2">
                <label className="flex items-start gap-3 text-sm text-ivory/80">
                  <input
                    type="checkbox"
                    checked={d.consent}
                    onChange={(e) => set("consent", e.target.checked)}
                    aria-invalid={!!errors.consent}
                    className="mt-1 size-4 shrink-0 accent-[var(--color-champagne)]"
                  />
                  I agree that KCC may use these details to respond to this inquiry.
                </label>
                {errors.consent && (
                  <p className="mt-2 text-xs text-clay" role="alert">
                    {errors.consent}
                  </p>
                )}
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-6">
        {step > 0 ? (
          <button type="button" onClick={() => setStep((s) => s - 1)} className="eyebrow inline-flex items-center gap-3 text-ivory/70 hover:text-ivory">
            <ArrowLeft className="size-4" strokeWidth={1.25} aria-hidden /> Back
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          disabled={busy}
          className="group eyebrow inline-flex items-center gap-4 bg-ivory px-8 py-4 !tracking-[0.22em] text-ink transition-colors hover:bg-champagne-soft disabled:opacity-60"
        >
          {step < STEPS.length - 1 ? "Continue" : busy ? "Sending…" : "Request a proposal"}
          <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} aria-hidden />
        </button>
      </div>
      <p id="inquiry-note" className="mt-8 text-xs text-ivory/50">
        Submitting this form requests a proposal. It is not a reservation or confirmed booking.
      </p>
    </form>
  );
}
