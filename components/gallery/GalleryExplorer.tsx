"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Expand } from "lucide-react";
import type { MediaAsset, MediaCategory } from "@/lib/types";
import { Lightbox } from "./Lightbox";

type Cat = { id: MediaCategory; label: string };

function Tile({ m, i, className, sizes, onOpen, reduce }: { m: MediaAsset; i: number; className: string; sizes: string; onOpen: (i: number) => void; reduce: boolean | null }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(i)}
      className={`group relative block w-full overflow-hidden bg-dusk text-left ${className}`}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      aria-label={`Open image: ${m.caption ?? m.alt}`}
    >
      <Image src={m.src} alt={m.alt} fill sizes={sizes} className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-soft)] group-hover:scale-[1.04]" style={{ objectPosition: m.focus }} />
      <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100" />
      <span className="absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-4 p-5 text-ivory opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <span className="font-display text-xl leading-tight">{m.caption}</span>
        <Expand className="size-4 shrink-0" strokeWidth={1.25} aria-hidden />
      </span>
    </motion.button>
  );
}


/**
 * Editorial gallery: images are laid out in alternating "spreads" — a hero frame
 * beside a stacked pair, then a wide panorama — rather than a uniform grid.
 */
export function GalleryExplorer({ items, categories }: { items: MediaAsset[]; categories: Cat[] }) {
  const [cat, setCat] = useState<MediaCategory | "all">("all");
  const [index, setIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const shown = useMemo(() => (cat === "all" ? items : items.filter((i) => i.category === cat)), [items, cat]);

  // Group into repeating spreads of 3 (feature + pair) and 1 (panorama).
  const spreads = useMemo(() => {
    const out: { type: "trio" | "wide"; items: { m: MediaAsset; i: number }[] }[] = [];
    let k = 0;
    while (k < shown.length) {
      const take = out.length % 2 === 1 ? 1 : 3;
      const slice = shown.slice(k, k + take).map((m, j) => ({ m, i: k + j }));
      out.push({ type: take === 1 ? "wide" : "trio", items: slice });
      k += take;
    }
    return out;
  }, [shown]);


  return (
    <>
      <div className="no-scrollbar -mx-[var(--gutter)] flex gap-8 overflow-x-auto border-b border-ink/10 px-[var(--gutter)]" role="group" aria-label="Filter gallery">
        {[{ id: "all" as const, label: "All" }, ...categories].map((c) => {
          const n = c.id === "all" ? items.length : items.filter((i) => i.category === c.id).length;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={cat === c.id}
              onClick={() => setCat(c.id)}
              className={`relative -mb-px shrink-0 border-b py-5 text-sm tracking-wide transition-colors ${cat === c.id ? "border-ink text-ink" : "border-transparent text-stone hover:text-ink"}`}
            >
              {c.label} <sup className="text-[10px] text-clay">{n}</sup>
            </button>
          );
        })}
      </div>

      <div className="mt-12 space-y-4 md:space-y-6">
        {spreads.map((s, si) =>
          s.type === "wide" ? (
            <Tile key={si} {...s.items[0]} onOpen={setIndex} reduce={reduce} className="aspect-[4/3] md:aspect-[21/9]" sizes="100vw" />
          ) : (
            <div key={si} className={`grid gap-4 md:grid-cols-12 md:gap-6 ${si % 4 === 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              {s.items[0] && <Tile {...s.items[0]} onOpen={setIndex} reduce={reduce} className="aspect-[4/5] md:col-span-7 md:aspect-auto md:min-h-[38rem]" sizes="(min-width:768px) 58vw, 100vw" />}
              {s.items.length > 1 && (
                <div className="grid gap-4 md:col-span-5 md:gap-6">
                  {s.items.slice(1).map((x) => (
                    <Tile key={x.m.id} {...x} onOpen={setIndex} reduce={reduce} className="aspect-[4/3] md:aspect-auto md:min-h-[18.5rem]" sizes="(min-width:768px) 42vw, 100vw" />
                  ))}
                </div>
              )}
            </div>
          ),
        )}
      </div>

      <Lightbox items={shown} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </>
  );
}
