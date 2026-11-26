"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { MediaAsset } from "@/lib/types";

type Props = { items: MediaAsset[]; index: number | null; onClose: () => void; onIndex: (i: number) => void };

export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const item = open ? items[index] : null;

  const prev = useCallback(() => index !== null && onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex]);
  const next = useCallback(() => index !== null && onIndex((index + 1) % items.length), [index, items.length, onIndex]);

  // Keep the latest handlers in a ref so the open/close effect runs once per opening.
  const keys = useRef({ prev, next, onClose });
  useEffect(() => {
    keys.current = { prev, next, onClose };
  });

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") keys.current.onClose();
      if (e.key === "ArrowLeft") keys.current.prev();
      if (e.key === "ArrowRight") keys.current.next();
      if (e.key === "Tab") {
        const els = Array.from(document.querySelectorAll<HTMLElement>("#lightbox button, #lightbox a"));
        const [f, l] = [els[0], els[els.length - 1]];
        if (e.shiftKey && document.activeElement === f) {
          e.preventDefault();
          l.focus();
        } else if (!e.shiftKey && document.activeElement === l) {
          e.preventDefault();
          f.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      prevFocus?.focus();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          id="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Image ${index! + 1} of ${items.length}: ${item.caption ?? item.alt}`}
          className="fixed inset-0 z-[70] flex flex-col bg-ink/[0.97] text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.4 }}
        >
          <div className="container-x flex h-20 shrink-0 items-center justify-between">
            <p className="eyebrow text-ivory/60 tabular-nums">
              {String(index! + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </p>
            <button ref={closeRef} onClick={onClose} className="group flex items-center gap-3" aria-label="Close gallery">
              <span className="eyebrow hidden sm:inline">Close</span>
              <X className="size-6 transition-transform duration-500 group-hover:rotate-90" strokeWidth={1} aria-hidden />
            </button>
          </div>

          <div className="relative flex-1" onClick={onClose}>
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                className="absolute inset-x-4 inset-y-0 md:inset-x-24"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                drag={reduce ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x > 80) prev();
                  else if (info.offset.x < -80) next();
                }}
              >
                <Image src={item.src} alt={item.alt} fill sizes="100vw" className="object-contain" loading="eager" />
              </motion.div>
            </AnimatePresence>
            <button onClick={(e) => (e.stopPropagation(), prev())} className="absolute left-2 top-1/2 -translate-y-1/2 p-3 text-ivory/70 hover:text-ivory md:left-6" aria-label="Previous image">
              <ChevronLeft className="size-8" strokeWidth={0.8} aria-hidden />
            </button>
            <button onClick={(e) => (e.stopPropagation(), next())} className="absolute right-2 top-1/2 -translate-y-1/2 p-3 text-ivory/70 hover:text-ivory md:right-6" aria-label="Next image">
              <ChevronRight className="size-8" strokeWidth={0.8} aria-hidden />
            </button>
          </div>

          <div className="container-x flex shrink-0 flex-col gap-2 py-6 md:flex-row md:items-end md:justify-between">
            <p className="font-display text-xl md:text-2xl">{item.caption ?? item.alt}</p>
            <p className="text-xs text-ivory/50">
              Photo:{" "}
              <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="link-line">
                {item.credit}
              </a>{" "}
              ·{" "}
              <a href={item.licenseUrl} target="_blank" rel="noopener noreferrer" className="link-line">
                {item.license}
              </a>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
