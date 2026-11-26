"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { DEPARTMENTS, validateInquiry, type ContactMessage, type Errors } from "@/lib/inquiry";
import { Field } from "./Field";

const empty: ContactMessage = { kind: "contact", department: "general", name: "", email: "", organization: "", subject: "", message: "", consent: false, website: "" };

export function ContactForm() {
  const [d, setD] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<null | { kind: "sent" | "not-configured" | "error"; text: string }>(null);

  const set = <K extends keyof ContactMessage>(k: K, v: ContactMessage[K]) => {
    setD((p) => ({ ...p, [k]: v }));
    if (errors[k as string]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validateInquiry(d);
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    setStatus(null);
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.delivered) {
        setStatus({ kind: "sent", text: `Thank you — your message has been received (reference ${json.reference}).` });
        setD(empty);
      } else if (json.notConfigured) {
        setStatus({
          kind: "not-configured",
          text: "Your message has not been sent: this website's messaging service is still being connected. Please keep a copy of your message and try again later.",
        });
      } else if (json.errors) setErrors(json.errors);
      else setStatus({ kind: "error", text: json.error ?? "Something went wrong. Please try again." });
    } catch {
      setStatus({ kind: "error", text: "We couldn't reach the server. Please check your connection and try again." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="relative">
      <fieldset>
        <legend className="eyebrow text-clay">I&rsquo;d like to reach</legend>
        <div className="mt-5 grid gap-px bg-ink/10 sm:grid-cols-2">
          {DEPARTMENTS.map((dep) => (
            <label
              key={dep.id}
              className={`flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-sm transition-colors ${d.department === dep.id ? "bg-ink text-ivory" : "bg-ivory hover:bg-cream"}`}
            >
              <span>{dep.label}</span>
              <input type="radio" name="department" value={dep.id} checked={d.department === dep.id} onChange={() => set("department", dep.id)} className="sr-only" />
              <span className={`size-2 rotate-45 ${d.department === dep.id ? "bg-champagne" : "border border-ink/30"}`} aria-hidden />
            </label>
          ))}
        </div>
      </fieldset>

      <div className="absolute -left-[9999px]" aria-hidden>
        <input tabIndex={-1} autoComplete="off" value={d.website} onChange={(e) => set("website", e.target.value)} />
      </div>

      <div className="mt-10 grid gap-x-10 gap-y-9 md:grid-cols-2">
        <Field label="Name" error={errors.name}>
          {(p) => <input {...p} className="field" autoComplete="name" value={d.name} onChange={(e) => set("name", e.target.value)} />}
        </Field>
        <Field label="Email" error={errors.email}>
          {(p) => <input {...p} type="email" className="field" autoComplete="email" value={d.email} onChange={(e) => set("email", e.target.value)} />}
        </Field>
        <Field label="Organisation" optional>
          {(p) => <input {...p} className="field" autoComplete="organization" value={d.organization} onChange={(e) => set("organization", e.target.value)} />}
        </Field>
        <Field label="Subject" error={errors.subject}>
          {(p) => <input {...p} className="field" value={d.subject} onChange={(e) => set("subject", e.target.value)} />}
        </Field>
        <Field label="Message" error={errors.message} className="md:col-span-2">
          {(p) => <textarea {...p} rows={6} className="field resize-y" value={d.message} onChange={(e) => set("message", e.target.value)} />}
        </Field>
        <div className="md:col-span-2">
          <label className="flex items-start gap-3 text-sm text-stone">
            <input type="checkbox" checked={d.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={!!errors.consent} className="mt-1 size-4 accent-[var(--color-ink)]" />
            I agree that KCC may use these details to respond to my message.
          </label>
          {errors.consent && (
            <p className="mt-2 text-xs text-clay" role="alert">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-8">
        <button type="submit" disabled={busy} className="group eyebrow inline-flex items-center gap-4 bg-ink px-8 py-4 !tracking-[0.22em] text-ivory transition-colors hover:bg-dusk disabled:opacity-60">
          {busy ? "Sending…" : "Send message"}
          <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} aria-hidden />
        </button>
      </div>
      <div aria-live="polite">
        {status && (
          <p className={`mt-8 flex max-w-2xl items-start gap-3 border-l-2 py-1 pl-4 text-sm ${status.kind === "sent" ? "border-hill text-hill" : "border-clay text-clay"}`}>
            {status.kind === "sent" && <Check className="mt-0.5 size-4 shrink-0" aria-hidden />}
            {status.text}
          </p>
        )}
      </div>
    </form>
  );
}
