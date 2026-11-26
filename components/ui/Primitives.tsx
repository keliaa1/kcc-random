import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { getMedia } from "@/lib/content";
import type { SourceRef, Verification } from "@/lib/types";
import { BasketRings } from "./Decor";

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`}>
      <span className="inline-block h-px w-8 bg-current opacity-60" aria-hidden />
      {children}
    </p>
  );
}

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "light" | "ghost";
  className?: string;
  external?: boolean;
};

/** Refined rectangular button: no radius, letter-spaced, arrow that travels on hover. */
export function Button({ href, children, variant = "solid", className = "", external }: BtnProps) {
  const styles = {
    solid: "bg-ink text-ivory hover:bg-dusk",
    outline: "border border-current hover:bg-ink hover:text-ivory hover:border-ink",
    light: "bg-ivory text-ink hover:bg-cream",
    ghost: "border border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10",
  }[variant];
  const cls = `group inline-flex items-center gap-4 px-7 py-4 eyebrow !tracking-[0.22em] transition-colors duration-500 ${styles} ${className}`;
  const Icon = external ? ArrowUpRight : ArrowRight;
  const inner = (
    <>
      <span>{children}</span>
      <Icon className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} aria-hidden />
    </>
  );
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {inner}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function TextLink({ href, children, className = "", external }: Omit<BtnProps, "variant">) {
  const cls = `group inline-flex items-center gap-2 eyebrow !tracking-[0.2em] ${className}`;
  const inner = (
    <>
      <span className="link-line pb-1">{children}</span>
      {external ? (
        <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.25} aria-hidden />
      ) : (
        <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} aria-hidden />
      )}
    </>
  );
  return external ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {inner}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

type PhotoProps = {
  id: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
  credit?: boolean;
  imgClassName?: string;
};

/** A media-register photograph, with optional on-image credit (required by CC BY licences). */
export function Photo({ id, className = "", sizes = "100vw", priority, fill = true, credit = true, imgClassName = "" }: PhotoProps) {
  const m = getMedia(id);
  return (
    <figure className={`${/(^|\s|!)absolute\b/.test(className) ? "" : "relative "}overflow-hidden bg-dusk ${className}`}>
      {fill ? (
        <Image
          src={m.src}
          alt={m.alt}
          fill
          sizes={sizes}
          preload={priority}
          className={`object-cover ${imgClassName}`}
          style={{ objectPosition: m.focus ?? "50% 50%" }}
        />
      ) : (
        <Image src={m.src} alt={m.alt} width={m.width} height={m.height} sizes={sizes} preload={priority} className={`h-auto w-full ${imgClassName}`} />
      )}
      {credit && (
        <figcaption className="pointer-events-none absolute bottom-2 right-3 z-10 max-w-[80%] truncate text-right text-[10px] tracking-wide text-white/70 [text-shadow:0_1px_6px_rgba(0,0,0,.6)]">
          © {m.credit} · {m.license}
        </figcaption>
      )}
    </figure>
  );
}

/** Clearly labelled placeholder used where no licensed photograph exists yet. */
export function PendingImage({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-cream text-champagne ${className}`} role="img" aria-label={`Photograph pending: ${label}`}>
      <BasketRings className="absolute size-[140%] max-w-none opacity-40" />
      <div className="relative z-10 max-w-[16rem] bg-ivory/90 px-5 py-4 text-center text-stone">
        <p className="eyebrow text-clay">Photograph pending</p>
        <p className="mt-2 text-sm leading-snug">{label}</p>
      </div>
    </div>
  );
}

const statusCopy: Record<Verification, { label: string; cls: string }> = {
  verified: { label: "Verified", cls: "text-hill" },
  reported: { label: "Reported", cls: "text-champagne" },
  tbc: { label: "On request", cls: "text-clay" },
};

export function StatusTag({ status, className = "" }: { status: Verification; className?: string }) {
  const s = statusCopy[status];
  return (
    <span className={`inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] ${s.cls} ${className}`}>
      <span className="inline-block size-1.5 rotate-45 bg-current" aria-hidden />
      {s.label}
    </span>
  );
}

export function SourceLink({ source, className = "" }: { source: SourceRef; className?: string }) {
  return (
    <a href={source.url} target="_blank" rel="noopener noreferrer" className={`link-line text-xs opacity-70 hover:opacity-100 ${className}`}>
      Source: {source.label}
    </a>
  );
}
