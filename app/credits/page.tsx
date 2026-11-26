import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { venueSources } from "@/content/venues";
import { getMediaByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sources & Photography Credits",
  description: "Photography credits, licences and factual sources used on the Kigali Convention Centre website.",
  alternates: { canonical: "/credits" },
};

export default function CreditsPage() {
  const media = getMediaByCategory();
  return (
    <>
      <PageHero eyebrow="Credits" title="Sources & photography" intro="Every photograph on this site is openly licensed and credited below. Factual claims are drawn from the public sources listed." variant="night" />
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x">
          <h2 className="display-md">Photography</h2>
          <p className="mt-4 max-w-2xl text-stone">
            Images are from Wikimedia Commons, resized and re-encoded for the web. Adaptations of CC BY-SA works are shared under the same licence.
          </p>
          <ul className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
            {media.map((m) => (
              <li key={m.id} className="grid grid-cols-[5rem_1fr] items-center gap-5 py-4 md:grid-cols-[6rem_1fr_14rem_10rem]">
                <div className="relative aspect-square overflow-hidden bg-cream">
                  <Image src={m.src} alt="" fill sizes="96px" className="object-cover" />
                </div>
                <div>
                  <p>{m.caption ?? m.alt}</p>
                  <a href={m.sourceUrl} target="_blank" rel="noopener noreferrer" className="link-line text-xs text-stone">
                    Source file ↗
                  </a>
                </div>
                <p className="col-start-2 text-sm md:col-start-auto">{m.credit}</p>
                <a href={m.licenseUrl} target="_blank" rel="noopener noreferrer" className="link-line col-start-2 text-sm text-clay md:col-start-auto">
                  {m.license}
                </a>
              </li>
            ))}
          </ul>

          <h2 className="display-md mt-24">Factual sources</h2>
          <ul className="mt-8 space-y-3">
            {[
              ...Object.values(venueSources),
              { label: "Cvent venue listing", url: "https://www.cvent.com/venues/kigali/convention-center/kigali-convention-centre/venue-01e15593-e59c-4985-8b29-d191ca3aee8f" },
            ].map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-line">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-2xl text-sm text-stone">
            Figures marked &ldquo;reported&rdquo; come from a single secondary source and are confirmed by the KCC events team. Typefaces: Cormorant
            Garamond and Jost (SIL Open Font License). Map data © OpenStreetMap contributors.
          </p>
        </div>
      </section>
    </>
  );
}
