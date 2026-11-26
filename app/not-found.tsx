import { Button } from "@/components/ui/Primitives";
import { DomeRings } from "@/components/ui/Decor";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[90svh] items-center overflow-hidden bg-ink text-ivory">
      <DomeRings className="pointer-events-none absolute -right-20 bottom-0 w-[640px] max-w-[90vw] text-champagne/25" rings={11} />
      <div className="container-x relative">
        <p className="eyebrow text-champagne">404</p>
        <h1 className="display-xl mt-6 max-w-3xl">
          This room <em className="text-champagne-soft">isn&rsquo;t on the plan.</em>
        </h1>
        <p className="lede mt-8 max-w-lg text-ivory/70">The page you were looking for has moved or never existed. Let us show you around.</p>
        <div className="mt-12 flex flex-wrap gap-4">
          <Button href="/" variant="light">Return home</Button>
          <Button href="/venues" variant="ghost">Explore venues</Button>
        </div>
      </div>
    </section>
  );
}
