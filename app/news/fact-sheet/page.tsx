import type { Metadata } from "next";
import { PrintButton } from "./PrintButton";
import { DomeMark } from "@/components/ui/Decor";
import { keyFigures, venueSources } from "@/content/venues";
import { hotel } from "@/content/hospitality";
import { site } from "@/content/site";
import { getEvents } from "@/lib/content";
import { formatEventDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Fact Sheet",
  description: "Kigali Convention Centre at a glance — key facts, figures and sources.",
  alternates: { canonical: "/news/fact-sheet" },
};

export default async function FactSheet() {
  const events = (await getEvents()).filter((e) => e.start < "2026");
  return (
    <div className="bg-ivory pb-24 pt-36 print:pt-0">
      <article className="container-x max-w-4xl">
        <header className="flex flex-wrap items-start justify-between gap-6 border-b border-ink pb-8">
          <div className="flex items-center gap-4">
            <DomeMark className="size-12 text-clay" />
            <div>
              <h1 className="font-display text-4xl">{site.name}</h1>
              <p className="eyebrow mt-1 text-stone">Fact sheet · reviewed November 2026</p>
            </div>
          </div>
          <PrintButton />
        </header>

        <section className="mt-10 grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="eyebrow text-clay">Location</h2>
            <p className="mt-3">{site.address.lines.join(", ")}</p>
            <p className="mt-1 text-sm text-stone">Around 5–6 km from Kigali International Airport (KGL)</p>
          </div>
          <div>
            <h2 className="eyebrow text-clay">History</h2>
            <p className="mt-3">Construction 2009–2016; officially launched July 2016.</p>
          </div>
          <div>
            <h2 className="eyebrow text-clay">Architecture</h2>
            <p className="mt-3">
              Dome-shaped auditorium reproducing a hut of the King&rsquo;s Palace; hotel façade replicating a traditional basket; dome illuminated at
              night in changing colours.
            </p>
          </div>
          <div>
            <h2 className="eyebrow text-clay">Hotel</h2>
            <p className="mt-3">
              {hotel.name} — {hotel.rooms} rooms, operated by {hotel.operator}.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="eyebrow text-clay">Key figures</h2>
          <table className="mt-4 w-full text-left text-sm">
            <tbody className="divide-y divide-ink/10 border-y border-ink/10">
              {keyFigures.map((f) => (
                <tr key={f.label}>
                  <td className="py-3 font-display text-2xl">{f.value}</td>
                  <td className="py-3">{f.label}</td>
                  <td className="py-3 text-stone">{f.source.label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-12">
          <h2 className="eyebrow text-clay">Selected events hosted</h2>
          <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10 text-sm">
            {events.map((e) => (
              <li key={e.slug} className="flex justify-between gap-6 py-2.5">
                <span>{e.title}</span>
                <span className="shrink-0 text-stone">{formatEventDate(e)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 text-xs text-stone">
          <h2 className="eyebrow text-clay">Sources</h2>
          <ul className="mt-3 space-y-1">
            {Object.values(venueSources).map((s) => (
              <li key={s.url}>
                {s.label} — {s.url}
              </li>
            ))}
          </ul>
          <p className="mt-6">Room-level capacities, dimensions and floor plans are provided by the KCC events team on request.</p>
        </section>
      </article>
    </div>
  );
}
