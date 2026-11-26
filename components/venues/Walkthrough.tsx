"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { MediaAsset } from "@/lib/types";

type Stop = { title: string; text: string; image: MediaAsset };

/**
 * Photographic walk-through of the complex, in the order a delegate experiences it.
 * Built only from authentic, licensed photographs — deliberately not a simulated 3D tour.
 */
export function Walkthrough({ stops }: { stops: Stop[] }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const regionRef = useRef<HTMLDivElement>(null);
  const go = useCallback((n: number) => setI((n + stops.length) % stops.length), [stops.length]);
  const s = stops[i];

  useEffect(() => {
    const el = regionRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    el.addEventListener("keydown", onKey);
    return () => el.removeEventListener("keydown", onKey);
  }, [i, go]);

  return (
    <div ref={regionRef} tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Photographic walk-through of KCC" className="outline-none">
      <div className="relative aspect-[4/5] overflow-hidden bg-dusk sm:aspect-[16/9] lg:aspect-[21/9]">
        <AnimatePresence mode="sync">
          <motion.div
            key={s.image.id}
            className="absolute inset-0"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={s.image.src} alt={s.image.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: s.image.focus }} />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-6 p-6 text-ivory md:flex-row md:items-end md:justify-between md:p-10">
          <div aria-live="polite" className="max-w-xl">
            <p className="eyebrow text-champagne-soft">
              Stop {String(i + 1).padStart(2, "0")} of {String(stops.length).padStart(2, "0")}
            </p>
            <h3 className="display-md mt-3">{s.title}</h3>
            <p className="mt-3 text-ivory/80">{s.text}</p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <button onClick={() => go(i - 1)} className="grid size-12 place-items-center border border-ivory/40 transition-colors hover:bg-ivory hover:text-ink" aria-label="Previous stop">
              <ArrowLeft className="size-4" strokeWidth={1.25} aria-hidden />
            </button>
            <button onClick={() => go(i + 1)} className="grid size-12 place-items-center border border-ivory/40 transition-colors hover:bg-ivory hover:text-ink" aria-label="Next stop">
              <ArrowRight className="size-4" strokeWidth={1.25} aria-hidden />
            </button>
          </div>
        </div>
        <p className="absolute right-3 top-3 text-[10px] text-white/70">
          © {s.image.credit} · {s.image.license}
        </p>
      </div>
      <ol className="mt-4 grid gap-2" style={{ gridTemplateColumns: `repeat(${stops.length}, minmax(0, 1fr))` }}>
        {stops.map((st, k) => (
          <li key={st.title}>
            <button onClick={() => go(k)} className="group block w-full pt-3 text-left" aria-label={`Go to stop ${k + 1}: ${st.title}`} aria-current={k === i ? "step" : undefined}>
              <span className={`block h-px transition-colors duration-500 ${k === i ? "bg-ink" : "bg-ink/15 group-hover:bg-ink/40"}`} />
              <span className={`mt-2 hidden truncate text-xs md:block ${k === i ? "text-ink" : "text-stone"}`}>{st.title}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
