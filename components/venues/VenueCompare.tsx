"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Minus } from "lucide-react";
import type { Venue } from "@/lib/types";
import { formatLabels } from "@/content/venues";

const FORMAT_KEYS = ["plenary", "conference", "meeting", "exhibition", "banquet", "reception", "concert"] as const;

/** Side-by-side comparison; visitors choose which spaces to compare (2–5). */
export function VenueCompare({ venues }: { venues: Venue[] }) {
  const [selected, setSelected] = useState<string[]>(venues.slice(0, 3).map((v) => v.slug));
  const toggle = (slug: string) =>
    setSelected((s) => (s.includes(slug) ? (s.length > 1 ? s.filter((x) => x !== slug) : s) : [...s, slug]));
  const cols = venues.filter((v) => selected.includes(v.slug));

  const range = (v: Venue) => {
    const { min, max } = v.guests;
    if (min && max) return `${min.toLocaleString("en")} – ${max.toLocaleString("en")}`;
    if (max) return `Up to ${max.toLocaleString("en")}`;
    if (min) return `From ${min.toLocaleString("en")}`;
    return "On request";
  };

  return (
    <div>
      <fieldset>
        <legend className="eyebrow text-clay">Choose spaces to compare</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {venues.map((v) => (
            <button
              key={v.slug}
              type="button"
              aria-pressed={selected.includes(v.slug)}
              onClick={() => toggle(v.slug)}
              className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs tracking-wide transition-colors ${
                selected.includes(v.slug) ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink"
              }`}
            >
              {selected.includes(v.slug) && <Check className="size-3" aria-hidden />}
              {v.name}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="-mx-[var(--gutter)] mt-10 overflow-x-auto px-[var(--gutter)]">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="sr-only">Comparison of selected KCC venues</caption>
          <thead>
            <tr className="border-b border-ink">
              <th scope="col" className="w-48 py-4 pr-6 align-bottom font-normal text-stone">
                &nbsp;
              </th>
              {cols.map((v) => (
                <th key={v.slug} scope="col" className="py-4 pr-6 align-bottom">
                  <Link href={`/venues/${v.slug}`} className="link-line font-display text-2xl font-normal">
                    {v.name}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            <tr>
              <th scope="row" className="py-4 pr-6 align-top font-normal text-stone">
                Guests
              </th>
              {cols.map((v) => (
                <td key={v.slug} className="py-4 pr-6 align-top">
                  <span className="font-display text-2xl">{range(v)}</span>
                  <span className="mt-1 block text-[11px] uppercase tracking-[0.14em] text-stone">
                    {v.guests.status === "verified" ? "Published" : v.guests.status === "reported" ? "Reported — confirm" : "Confirmed on enquiry"}
                  </span>
                </td>
              ))}
            </tr>
            <tr>
              <th scope="row" className="py-4 pr-6 align-top font-normal text-stone">
                Best for
              </th>
              {cols.map((v) => (
                <td key={v.slug} className="py-4 pr-6 align-top">
                  {v.kicker}
                </td>
              ))}
            </tr>
            {FORMAT_KEYS.map((f) => (
              <tr key={f}>
                <th scope="row" className="py-3 pr-6 font-normal text-stone">
                  {formatLabels[f]}
                </th>
                {cols.map((v) => (
                  <td key={v.slug} className="py-3 pr-6">
                    {v.formats.includes(f) ? (
                      <Check className="size-4 text-hill" aria-label="Suitable" />
                    ) : (
                      <Minus className="size-4 text-ink/25" aria-label="Not typical" />
                    )}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row" className="py-4 pr-6 align-top font-normal text-stone">
                Specification on request
              </th>
              {cols.map((v) => (
                <td key={v.slug} className="py-4 pr-6 align-top text-xs leading-relaxed text-stone">
                  {v.onRequest.join(" · ")}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
