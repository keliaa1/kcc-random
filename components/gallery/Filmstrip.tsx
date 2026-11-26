"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { MediaAsset } from "@/lib/types";

/** Scroll-linked horizontal filmstrip of varied frame sizes. */
export function Filmstrip({ items }: { items: MediaAsset[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["4%", reduce ? "4%" : "-38%"]);
  const shapes = ["h-[22rem] w-[17rem] md:h-[34rem] md:w-[26rem]", "h-[16rem] w-[24rem] md:h-[24rem] md:w-[36rem] self-end", "h-[20rem] w-[15rem] md:h-[30rem] md:w-[22rem]", "h-[18rem] w-[27rem] md:h-[26rem] md:w-[40rem] self-center"];

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.ul className="flex w-max items-start gap-5 md:gap-8" style={{ x }}>
        {items.map((m, i) => (
          <li key={m.id} className={`relative shrink-0 overflow-hidden ${shapes[i % shapes.length]}`}>
            <Image src={m.src} alt={m.alt} fill sizes="40vw" className="object-cover" style={{ objectPosition: m.focus }} />
            <p className="absolute bottom-2 right-3 text-[9px] text-white/70 [text-shadow:0_1px_4px_rgba(0,0,0,.7)]">© {m.credit}</p>
          </li>
        ))}
      </motion.ul>
    </div>
  );
}
