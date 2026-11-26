"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { EventFormat, Venue } from "@/lib/types";

const FORMATS: { id: EventFormat | "any"; label: string }[] = [
  { id: "any", label: "Any format" },
  { id: "plenary", label: "Summit / plenary" },
  { id: "conference", label: "Conference session" },
  { id: "meeting", label: "Board meeting" },
  { id: "exhibition", label: "Exhibition" },
  { id: "banquet", label: "Gala / banquet" },
  { id: "reception", label: "Reception" },
  { id: "concert", label: "Performance" },
];

// Log scale for the capacity rail: 10 → 3,000 guests
const MIN = 10;
const MAX = 3000;
const toPct = (n: number) => (Math.log(n / MIN) / Math.log(MAX / MIN)) * 100;
const fromSlider = (v: number) => {
  const n = MIN * Math.pow(MAX / MIN, v / 1000);
  const step = n < 50 ? 5 : n < 300 ? 10 : n < 1000 ? 50 : 100;
  return Math.max(MIN, Math.round(n / step) * step);
};
const toSlider = (n: number) => Math.round(toPct(n) * 10);

type Fit = "fits" | "confirm" | "no";

function assess(v: Venue, guests: number, format: EventFormat | "any"): { fit: Fit; note: string } {
  const formatOk = format === "any" || v.formats.includes(format);
  if (!formatOk) return { fit: "no", note: "Not typically used for this format" };
  const { min, max, status } = v.guests;
  if (max !== null && guests > max) return { fit: "no", note: `Published maximum ${max.toLocaleString("en")}` };
  if (min !== null && guests < min * 0.5 && v.kind !== "meeting-room") return { fit: "no", note: "Better suited to larger groups" };
  if (max === null && (v.kind === "meeting-room" || v.kind === "lounge") && guests > 200)
    return { fit: "no", note: "Designed for smaller groups — see the halls" };
  if (max === null) return { fit: "confirm", note: "Capacity confirmed on enquiry" };
  if (status !== "verified") return { fit: "confirm", note: "Within reported range — confirm with our team" };
  return { fit: "fits", note: "Within published capacity" };
}

export function VenueFinder({ venues, compact = false }: { venues: Venue[]; compact?: boolean }) {
  const [guests, setGuests] = useState(400);
  const [format, setFormat] = useState<EventFormat | "any">("any");
  const reduce = useReducedMotion();
  const sliderId = useId();

  const results = useMemo(() => venues.map((v) => ({ v, ...assess(v, guests, format) })), [venues, guests, format]);
  const matches = results.filter((r) => r.fit !== "no").length;

  return (
    <div className={compact ? "" : "border-t border-ink/10 pt-12"}>
      <div className="grid gap-12 lg:grid-cols-12">
        {/* Controls */}
        <div className="lg:col-span-4">
          <label htmlFor={sliderId} className="eyebrow text-clay">
            Expected guests
          </label>
          <p className="mt-4 font-display text-7xl font-light leading-none tabular-nums md:text-8xl" aria-live="polite">
            {guests.toLocaleString("en")}
          </p>
          <input
            id={sliderId}
            type="range"
            min={0}
            max={1000}
            value={toSlider(guests)}
            onChange={(e) => setGuests(fromSlider(Number(e.target.value)))}
            aria-valuetext={`${guests} guests`}
            className="mt-8 w-full accent-[var(--color-clay)]"
          />
          <div className="mt-2 flex justify-between text-xs text-stone">
            <span>10</span>
            <span>3,000</span>
          </div>

          <fieldset className="mt-10">
            <legend className="eyebrow text-clay">Event format</legend>
            <div className="mt-4 flex flex-wrap gap-2">
              {FORMATS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={format === f.id}
                  onClick={() => setFormat(f.id)}
                  className={`border px-3.5 py-2 text-xs tracking-wide transition-colors duration-300 ${
                    format === f.id ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </fieldset>
          <p className="mt-8 text-sm text-stone">
            {matches} of {venues.length} spaces may suit {guests.toLocaleString("en")} guests. Final layouts and capacities are confirmed by the KCC events
            team in your proposal.
          </p>
        </div>

        {/* Capacity rail */}
        <div className="lg:col-span-8">
          <div className="relative">
            <div className="mb-3 hidden grid-cols-[38%_1fr] text-[10px] uppercase tracking-[0.18em] text-stone md:grid" aria-hidden>
              <span>Space</span>
              <div className="relative h-4">
                {[10, 100, 1000, 3000].map((n) => (
                  <span key={n} className="absolute -translate-x-1/2 last:-translate-x-full first:translate-x-0" style={{ left: `${toPct(n)}%` }}>
                    {n.toLocaleString("en")}
                  </span>
                ))}
              </div>
            </div>
            <ul className="divide-y divide-ink/10 border-y border-ink/10">
              {results.map(({ v, fit, note }) => {
                const lo = v.guests.min ?? MIN;
                const hi = v.guests.max;
                return (
                  <li key={v.slug} className={`grid grid-cols-1 items-center gap-3 py-5 transition-opacity duration-500 md:grid-cols-[38%_1fr] ${fit === "no" ? "opacity-35" : ""}`}>
                    <div className="pr-6">
                      <Link href={`/venues/${v.slug}`} className="group inline-flex items-center gap-2">
                        <span className="font-display text-2xl leading-tight">{v.name}</span>
                        <ArrowRight className="size-4 opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100" strokeWidth={1.25} aria-hidden />
                      </Link>
                      <p className={`mt-1 text-xs ${fit === "fits" ? "text-hill" : fit === "confirm" ? "text-clay" : "text-stone"}`}>
                        <span className="mr-1.5 inline-block size-1.5 rotate-45 bg-current align-middle" aria-hidden />
                        {fit === "fits" ? "Suitable" : fit === "confirm" ? "Possible" : "Unlikely"} — {note}
                      </p>
                    </div>
                    <div className="relative h-8" aria-hidden>
                      <div className="absolute inset-y-[14px] left-0 right-0 bg-ink/[0.06]" />
                      <motion.div
                        className={`absolute inset-y-[11px] ${hi ? "bg-ink" : "bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_6px,transparent_6px_10px)]"}`}
                        initial={false}
                        animate={{ left: `${toPct(lo)}%`, width: `${(hi ? toPct(hi) : 100) - toPct(lo)}%` }}
                        transition={{ duration: reduce ? 0 : 0.6 }}
                        style={{ opacity: v.guests.status === "verified" ? 1 : 0.45 }}
                      />
                      <motion.div
                        className="absolute inset-y-0 w-px bg-clay"
                        initial={false}
                        animate={{ left: `${toPct(guests)}%` }}
                        transition={{ duration: reduce ? 0 : 0.3 }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[11px] text-stone">
              <span className="flex items-center gap-2">
                <span className="inline-block h-1.5 w-6 bg-ink" /> Published capacity
              </span>
              <span className="flex items-center gap-2">
                <span className="inline-block h-1.5 w-6 bg-ink/45" /> Reported range
              </span>
              <span className="flex items-center gap-2">
                <span className="inline-block h-1.5 w-6 bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_6px,transparent_6px_10px)]" /> Upper limit on request
              </span>
              <span className="flex items-center gap-2">
                <span className="inline-block h-3 w-px bg-clay" /> Your guests
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
