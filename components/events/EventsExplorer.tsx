"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { EventCategory, KccEvent, MediaAsset } from "@/lib/types";
import { isPast } from "@/lib/format";
import { useToday } from "@/lib/useToday";
import { EventRow } from "./EventCard";

type Props = { events: KccEvent[]; images: Record<string, MediaAsset>; buildDate: string };

export function EventsExplorer({ events, images, buildDate }: Props) {
  const today = useToday(buildDate);
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<EventCategory | "all">("all");
  const [org, setOrg] = useState<"all" | "kcc" | "third-party">("all");

  const cats = useMemo(() => Array.from(new Set(events.map((e) => e.category))).sort(), [events]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return events
      .filter((e) => (tab === "past" ? isPast(e, today) : !isPast(e, today)))
      .filter((e) => cat === "all" || e.category === cat)
      .filter((e) => org === "all" || e.organiser === org)
      .filter((e) => !term || `${e.title} ${e.summary} ${e.organiserName} ${e.category}`.toLowerCase().includes(term))
      .sort((a, b) => (tab === "upcoming" ? a.start.localeCompare(b.start) : b.start.localeCompare(a.start)));
  }, [events, tab, q, cat, org, today]);

  const counts = {
    upcoming: events.filter((e) => !isPast(e, today)).length,
    past: events.filter((e) => isPast(e, today)).length,
  };

  return (
    <div>
      <div className="flex flex-col gap-8 border-b border-ink/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div role="tablist" aria-label="Event timeframe" className="flex gap-8">
          {(["upcoming", "past"] as const).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`font-display text-4xl font-light capitalize transition-colors md:text-5xl ${tab === t ? "text-ink italic" : "text-ink/30 hover:text-ink/60"}`}
            >
              {t === "upcoming" ? "Upcoming" : "Past highlights"}
              <sup className="ml-1 font-sans text-xs not-italic">{counts[t]}</sup>
            </button>
          ))}
        </div>
        <label className="relative block w-full max-w-sm">
          <span className="sr-only">Search events</span>
          <Search className="absolute left-0 top-1/2 size-4 -translate-y-1/2 text-stone" strokeWidth={1.25} aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search events, organisers…" className="field pl-7" />
        </label>
      </div>

      <div className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {(["all", ...cats] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c as EventCategory | "all")}
              className={`border px-3.5 py-2 text-xs tracking-wide transition-colors ${cat === c ? "border-ink bg-ink text-ivory" : "border-ink/20 hover:border-ink"}`}
            >
              {c === "all" ? "All categories" : c}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 text-sm">
          <span className="eyebrow text-clay">Organiser</span>
          <select value={org} onChange={(e) => setOrg(e.target.value as typeof org)} className="field !w-auto !py-2">
            <option value="all">All events</option>
            <option value="kcc">Organised by KCC</option>
            <option value="third-party">Hosted at KCC (third-party)</option>
          </select>
        </label>
      </div>

      <div aria-live="polite">
        {filtered.length ? (
          filtered.map((e) => <EventRow key={e.slug} e={e} image={e.imageId ? images[e.imageId] : undefined} past={tab === "past"} />)
        ) : (
          <div className="border-t border-ink/10 py-20 text-center">
            <p className="display-sm">No events match these filters.</p>
            <p className="mt-3 text-stone">
              {org === "kcc"
                ? "KCC-organised programming will be published here as it is announced."
                : "Try another category or clear your search."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
