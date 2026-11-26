"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { MediaAsset } from "@/lib/types";

type Chapter = {
  id: string;
  numeral: string;
  title: string;
  subtitle: string;
  text: string;
  source: { label: string; url: string };
  image: MediaAsset;
};

/**
 * Scroll-led story in three chapters — The Dome, The Weave, The Light.
 * On large screens a sticky stage swaps photograph + line drawing as each chapter
 * enters view; tabs allow direct navigation. On small screens chapters stack.
 */
export function ArchitectureStory({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (i: number) => refs.current[i]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });

  return (
    <section className="relative bg-ink text-ivory" aria-labelledby="arch-title">
      <div className="container-x pt-28 md:pt-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-champagne">Architecture & meaning</p>
            <h2 id="arch-title" className="display-lg mt-5">
              A palace, a basket <em className="text-champagne-soft">&amp; a lantern.</em>
            </h2>
          </div>
          <p className="lede self-end text-ivory/70 lg:col-span-5 lg:col-start-8">
            KCC was conceived to speak Rwanda&rsquo;s own architectural language. Three ideas shape the complex — each drawn from the country&rsquo;s
            heritage, each translated into steel, glass and light.
          </p>
        </div>

        <div role="tablist" aria-label="Architecture chapters" className="mt-16 hidden gap-10 border-b border-ivory/10 lg:flex">
          {chapters.map((c, i) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={active === i}
              onClick={() => go(i)}
              className={`relative -mb-px flex items-baseline gap-3 pb-5 transition-colors duration-500 ${active === i ? "text-ivory" : "text-ivory/40 hover:text-ivory/70"}`}
            >
              <span className="font-display text-lg italic text-champagne">{c.numeral}</span>
              <span className="eyebrow">{c.title}</span>
              {active === i && <motion.span layoutId="arch-tab" className="absolute inset-x-0 bottom-0 h-px bg-champagne" />}
            </button>
          ))}
        </div>
      </div>

      <div className="container-x grid pb-28 md:pb-36 lg:grid-cols-12 lg:gap-16">
        {/* Sticky stage */}
        <div className="hidden lg:col-span-7 lg:block">
          <div className="sticky top-24 h-[calc(100svh-8rem)] py-10">
            <div className="relative h-full overflow-hidden">
              <AnimatePresence mode="sync">
                <motion.div
                  key={chapters[active].id}
                  className="absolute inset-0"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={chapters[active].image.src}
                    alt={chapters[active].image.alt}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: chapters[active].image.focus }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-6">
                <Diagram id={chapters[active].id} />
                <p className="max-w-[50%] text-right text-[10px] tracking-wide text-ivory/60">
                  © {chapters[active].image.credit} · {chapters[active].image.license}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Chapters */}
        <div className="lg:col-span-5">
          {chapters.map((c, i) => (
            <article
              key={c.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-index={i}
              aria-labelledby={`ch-${c.id}`}
              className="flex min-h-[auto] flex-col justify-center border-b border-ivory/10 py-16 last:border-0 lg:min-h-[85svh] lg:py-24"
            >
              <div className="relative mb-10 aspect-[4/3] overflow-hidden lg:hidden">
                <Image src={c.image.src} alt={c.image.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: c.image.focus }} />
              </div>
              <p className="font-display text-6xl font-light italic text-champagne md:text-7xl">{c.numeral}</p>
              <h3 id={`ch-${c.id}`} className="display-md mt-6">
                {c.title}
              </h3>
              <p className="eyebrow mt-3 text-champagne-soft">{c.subtitle}</p>
              <p className="lede mt-8 text-ivory/75">{c.text}</p>
              <a href={c.source.url} target="_blank" rel="noopener noreferrer" className="link-line mt-8 w-fit text-xs text-ivory/45 hover:text-ivory/80">
                Source: {c.source.label}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Small explanatory line drawing that accompanies each chapter. */
function Diagram({ id }: { id: string }) {
  const reduce = useReducedMotion();
  const draw = (d: number) => ({
    initial: reduce ? false : ({ pathLength: 0, opacity: 0 } as const),
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration: 1.6, delay: d, ease: [0.22, 1, 0.36, 1] as const },
  });
  return (
    <div className="bg-ink/70 p-5 backdrop-blur-[2px]">
      <svg key={id} viewBox="0 0 160 110" className="h-24 w-36 text-champagne" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
        {id === "dome" && (
          <>
            {/* traditional conical palace hut → stepped dome */}
            <motion.path d="M10 96 L42 30 L74 96" {...draw(0)} />
            <motion.path d="M42 30 L42 18" {...draw(0.2)} />
            <motion.path d="M20 76 Q42 82 64 76 M27 60 Q42 65 57 60 M34 45 Q42 48 50 45" {...draw(0.3)} opacity={0.7} />
            <motion.path d="M82 63 L94 63" strokeDasharray="2 3" {...draw(0.6)} />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const y = 96 - i * 11;
              const hw = 30 - i * i * 0.9;
              return <motion.path key={i} d={`M ${128 - hw} ${y} Q 128 ${y + 5} ${128 + hw} ${y}`} {...draw(0.7 + i * 0.08)} />;
            })}
            <motion.path d="M128 38 L128 26" {...draw(1.2)} />
          </>
        )}
        {id === "weave" && (
          <>
            {Array.from({ length: 13 }, (_, i) => (
              <motion.path key={i} d={`M ${14 + i * 10.5} 14 L ${14 + i * 10.5} 96`} {...draw(i * 0.05)} opacity={i % 3 === 0 ? 1 : 0.5} />
            ))}
            {[30, 55, 80].map((y, i) => (
              <motion.path key={y} d={`M8 ${y} ${Array.from({ length: 15 }, (_, k) => `L ${8 + k * 10.3} ${y + (k % 2 ? -5 : 5)}`).join(" ")}`} {...draw(0.6 + i * 0.15)} />
            ))}
          </>
        )}
        {id === "light" && (
          <>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const y = 92 - i * 12;
              const hw = 56 - i * i * 1.6;
              return (
                <motion.path
                  key={i}
                  d={`M ${80 - hw} ${y} Q 80 ${y + 6} ${80 + hw} ${y}`}
                  {...draw(i * 0.1)}
                  style={reduce ? undefined : { animation: `dome-glow 6s ${i * 0.4}s ease-in-out infinite` }}
                  strokeWidth={1.4}
                />
              );
            })}
            <motion.path d="M80 30 L80 14" {...draw(0.8)} />
            <motion.circle cx="80" cy="12" r="1.6" fill="currentColor" {...draw(1)} />
          </>
        )}
      </svg>
      <p className="eyebrow mt-3 !text-[0.55rem] text-ivory/60">
        {id === "dome" ? "Palace hut → dome" : id === "weave" ? "Basket weave → façade" : "Rings of changing light"}
      </p>
    </div>
  );
}
