"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import type { MediaAsset } from "@/lib/types";

/**
 * Cinematic hero: the dome by day dissolves toward the dome by night as you scroll —
 * the building's two identities in a single gesture.
 */
export function HomeHero({ day, night }: { day: MediaAsset; night: MediaAsset }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const nightOpacity = useTransform(scrollYProgress, [0.05, 0.6], [0, reduce ? 0 : 1]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "40%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  const words = ["Where", "Africa", "Meets", "the", "World."];

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink text-ivory" aria-labelledby="hero-title">
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src={day.src}
          alt={day.alt}
          fill
          preload
          sizes="100vw"
          className="animate-slow-zoom object-cover"
          style={{ objectPosition: day.focus }}
        />
        <motion.div className="absolute inset-0" style={{ opacity: nightOpacity }}>
          <Image src={night.src} alt={night.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: night.focus }} />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/10 to-ink/80" aria-hidden />
      <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-ink/50 to-transparent" aria-hidden />

      <motion.div className="container-x relative flex h-full flex-col justify-end pb-24 md:pb-28" style={{ y: textY, opacity: textOpacity }}>
        <motion.p
          className="eyebrow text-champagne-soft"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1.2 }}
        >
          Kigali Convention Centre · Rwanda
        </motion.p>
        <h1 id="hero-title" className="display-xl mt-6 max-w-[14ch]">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                className={`inline-block ${w === "World." ? "italic text-champagne-soft" : ""}`}
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.45 + i * 0.09, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </motion.span>
              {i < words.length - 1 && " "}
            </span>
          ))}
        </h1>
        <motion.div
          className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="lede max-w-xl text-ivory/85">
            Crowned by a dome drawn from the King&rsquo;s Palace, KCC brings heads of state, global congresses, exhibitions and celebrations to the
            heart of Kigali.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/venues" className="group eyebrow inline-flex items-center gap-4 bg-ivory px-7 py-4 !tracking-[0.22em] text-ink transition-colors duration-500 hover:bg-cream">
              Explore our venues
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} aria-hidden />
            </Link>
            <Link
              href="/host-an-event"
              className="group eyebrow inline-flex items-center gap-4 border border-ivory/50 px-7 py-4 !tracking-[0.22em] transition-colors duration-500 hover:border-ivory hover:bg-ivory/10"
            >
              Host your event
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} aria-hidden />
            </Link>
          </div>
        </motion.div>
      </motion.div>

      <a href="#introduction" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-ivory/70 hover:text-ivory md:flex" aria-label="Scroll to introduction">
        <span className="eyebrow !text-[0.6rem]">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-ivory/20">
          <span className="animate-scroll-cue absolute inset-0 bg-ivory" />
        </span>
      </a>
      <p className="absolute bottom-2 right-3 text-[10px] text-white/60">
        © {day.credit} · {day.license}
      </p>
    </section>
  );
}
