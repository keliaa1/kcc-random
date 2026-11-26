import { Photo } from "@/components/ui/Primitives";
import { DomeRings } from "@/components/ui/Decor";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  imageId?: string;
  /** "image": full-bleed photograph. "night": typographic, midnight with dome drawing. */
  variant?: "image" | "night";
  children?: React.ReactNode;
};

export function PageHero({ eyebrow, title, intro, imageId, variant = "image", children }: Props) {
  if (variant === "night" || !imageId) {
    return (
      <section className="relative overflow-hidden bg-ink pb-20 pt-40 text-ivory md:pb-28 md:pt-52">
        <DomeRings className="pointer-events-none absolute -right-20 top-10 w-[640px] max-w-[90vw] text-champagne/25" rings={11} />
        <div className="container-x relative">
          <p className="eyebrow text-champagne">{eyebrow}</p>
          <h1 className="display-xl mt-6 max-w-5xl">{title}</h1>
          {intro && <div className="lede mt-10 max-w-2xl text-ivory/75">{intro}</div>}
          {children}
        </div>
      </section>
    );
  }
  return (
    <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-ink text-ivory md:min-h-[86svh]">
      <Photo id={imageId} priority className="!absolute inset-0 animate-slow-zoom" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" aria-hidden />
      <div className="container-x relative pb-16 pt-40 md:pb-24">
        <p className="eyebrow text-champagne-soft">{eyebrow}</p>
        <h1 className="display-xl mt-6 max-w-5xl">{title}</h1>
        {intro && <div className="lede mt-8 max-w-2xl text-ivory/80">{intro}</div>}
        {children}
      </div>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  children,
  className = "",
  align = "left",
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}>
      <p className={`eyebrow text-clay ${align === "center" ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2 className="display-lg mt-5">{title}</h2>
      {children && <div className="lede mt-7 text-stone">{children}</div>}
    </div>
  );
}
