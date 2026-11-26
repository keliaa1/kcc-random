"use client";

import Image from "next/image";
import type { KccEvent, MediaAsset } from "@/lib/types";
import { eventBadge, formatEventDate, isPast } from "@/lib/format";
import { useToday } from "@/lib/useToday";
import { OrganiserTag } from "./EventCard";

/** Homepage: what's next at KCC, then a ribbon of landmark past gatherings. */
export function HomeEvents({ events, images, buildDate }: { events: KccEvent[]; images: Record<string, MediaAsset>; buildDate: string }) {
  const today = useToday(buildDate);
  const upcoming = events.filter((e) => !isPast(e, today)).sort((a, b) => a.start.localeCompare(b.start)).slice(0, 2);
  const past = events.filter((e) => isPast(e, today)).sort((a, b) => b.start.localeCompare(a.start)).slice(0, 6);

  return (
    <div>
      {upcoming.length > 0 && (
        <div className="grid gap-px bg-ivory/10 md:grid-cols-2">
          {upcoming.map((e) => {
            const b = eventBadge(e);
            const img = e.imageId ? images[e.imageId] : undefined;
            return (
              <a
                key={e.slug}
                href={e.link?.url ?? "/events"}
                target={e.link ? "_blank" : undefined}
                rel={e.link ? "noopener noreferrer" : undefined}
                className="group relative flex min-h-[26rem] flex-col justify-end overflow-hidden bg-ink p-8 md:p-10"
              >
                {img && (
                  <Image
                    src={img.src}
                    alt=""
                    fill
                    sizes="(min-width:768px) 50vw, 100vw"
                    className="object-cover opacity-35 transition-all duration-[1.6s] ease-[var(--ease-soft)] group-hover:scale-105 group-hover:opacity-45"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" aria-hidden />
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <OrganiserTag organiser={e.organiser} />
                    <span className="eyebrow text-champagne">{e.category}</span>
                  </div>
                  <p className="mt-8 font-display text-7xl font-light leading-none">
                    {b.day} <span className="text-3xl italic text-champagne-soft">{b.month} {b.year}</span>
                  </p>
                  <h3 className="display-sm mt-5 max-w-lg">{e.title}</h3>
                  <p className="mt-3 text-sm text-ivory/60">
                    {formatEventDate(e)} · {e.venueNote ?? "Kigali Convention Centre"}
                  </p>
                  {e.link && <span className="eyebrow link-line mt-6 inline-block pb-1 text-champagne-soft">{e.link.label} ↗</span>}
                </div>
              </a>
            );
          })}
        </div>
      )}

      <div className="mt-20">
        <p className="eyebrow text-champagne">The world has gathered here</p>
        <ul className="no-scrollbar -mx-[var(--gutter)] mt-8 flex snap-x gap-px overflow-x-auto px-[var(--gutter)]">
          {past.map((e) => (
            <li key={e.slug} className="w-72 shrink-0 snap-start border-l border-ivory/15 pl-6 pr-8 md:w-80">
              <p className="font-display text-5xl font-light text-ivory/90">{e.start.slice(0, 4)}</p>
              <p className="mt-4 text-lg leading-snug">{e.title}</p>
              <p className="mt-2 text-sm text-ivory/50">{e.organiserName}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
