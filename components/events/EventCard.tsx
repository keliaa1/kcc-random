import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { KccEvent, MediaAsset } from "@/lib/types";
import { eventBadge, formatEventDate } from "@/lib/format";

export function OrganiserTag({ organiser, tone = "dark" }: { organiser: KccEvent["organiser"]; tone?: "dark" | "light" }) {
  const kcc = organiser === "kcc";
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-1 text-[10px] font-medium uppercase tracking-[0.16em] ${
        kcc ? "border-champagne text-champagne" : tone === "dark" ? "border-ivory/25 text-ivory/70" : "border-ink/20 text-stone"
      }`}
    >
      {kcc ? "Organised by KCC" : "Hosted at KCC"}
    </span>
  );
}

/** Row-style event listing used on the Events page and homepage. */
export function EventRow({ e, image, past, tone = "light" }: { e: KccEvent; image?: MediaAsset; past?: boolean; tone?: "light" | "dark" }) {
  const b = eventBadge(e);
  const muted = tone === "dark" ? "text-ivory/60" : "text-stone";
  return (
    <article className={`group grid grid-cols-[4.5rem_1fr] gap-5 border-t py-8 md:grid-cols-[7rem_1fr_14rem] md:gap-8 ${tone === "dark" ? "border-ivory/10" : "border-ink/10"}`}>
      <div className="leading-none">
        <p className="font-display text-5xl font-light md:text-6xl">{b.day}</p>
        <p className={`eyebrow mt-2 ${muted}`}>
          {b.month} {b.year}
        </p>
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <OrganiserTag organiser={e.organiser} tone={tone} />
          <span className={`eyebrow ${tone === "dark" ? "text-champagne" : "text-clay"}`}>{e.category}</span>
          {past && <span className={`eyebrow ${muted}`}>Past event</span>}
        </div>
        <h3 className="display-sm mt-4">{e.title}</h3>
        <p className={`mt-2 text-sm ${muted}`}>
          {formatEventDate(e)} · {e.venueNote ?? "Kigali Convention Centre"} · {e.organiserName}
        </p>
        <p className={`mt-4 max-w-2xl ${tone === "dark" ? "text-ivory/80" : "text-ink/80"}`}>{e.summary}</p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs">
          {e.link && (
            <a href={e.link.url} target="_blank" rel="noopener noreferrer" className="eyebrow link-line inline-flex items-center gap-1.5 pb-0.5">
              {e.link.label}
              <ArrowUpRight className="size-3.5" strokeWidth={1.25} aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {e.sources.map((s) => (
            <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className={`link-line ${muted}`}>
              Source: {s.label}
            </a>
          ))}
        </div>
      </div>
      {image ? (
        <div className="relative col-span-2 aspect-[16/10] overflow-hidden md:col-span-1 md:aspect-[4/3]">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 14rem, 100vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-soft)] group-hover:scale-105" />
          <p className="absolute bottom-1 right-2 text-[9px] text-white/70 [text-shadow:0_1px_4px_rgba(0,0,0,.7)]">© {image.credit}</p>
        </div>
      ) : (
        <div className="hidden md:block" />
      )}
    </article>
  );
}
