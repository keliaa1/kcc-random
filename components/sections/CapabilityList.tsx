"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { MediaAsset } from "@/lib/types";

type Item = { id: string; title: string; text: string; image: MediaAsset };

/** Editorial list of event types; the photograph follows the item in focus. */
export function CapabilityList({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const img = items[active].image;

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <ol className="lg:col-span-7">
        {items.map((it, i) => (
          <li key={it.id} className="border-t border-ink/10 last:border-b">
            <Link
              href={`/host-an-event#${it.id}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-7 md:py-8"
            >
              <span className="eyebrow text-clay">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className={`display-sm block transition-all duration-500 ${active === i ? "translate-x-2 italic" : ""}`}>{it.title}</span>
                <span
                  className={`block overflow-hidden text-stone transition-all duration-700 ${
                    active === i ? "mt-3 max-h-32 opacity-100" : "max-h-0 opacity-0 lg:max-h-0"
                  }`}
                >
                  {it.text}
                </span>
              </span>
              <ArrowRight className={`size-5 transition-all duration-500 ${active === i ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`} strokeWidth={1} aria-hidden />
            </Link>
          </li>
        ))}
      </ol>
      <div className="relative hidden lg:col-span-5 lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-dusk">
          <AnimatePresence mode="sync">
            <motion.div
              key={img.id}
              className="absolute inset-0"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image src={img.src} alt={img.alt} fill sizes="40vw" className="object-cover" style={{ objectPosition: img.focus }} />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5 pt-16 text-ivory">
            <p className="text-sm">{img.caption}</p>
            <p className="mt-1 text-[10px] text-ivory/60">
              © {img.credit} · {img.license}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
