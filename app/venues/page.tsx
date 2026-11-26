import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { VenueFinder } from "@/components/venues/VenueFinder";
import { VenueCompare } from "@/components/venues/VenueCompare";
import { Walkthrough } from "@/components/venues/Walkthrough";
import { Reveal } from "@/components/ui/Reveal";
import { Button, PendingImage, Photo, StatusTag } from "@/components/ui/Primitives";
import { ImigongoBand } from "@/components/ui/Decor";
import { keyFigures } from "@/content/venues";
import { getMedia, getVenues } from "@/lib/content";

export const metadata: Metadata = {
  title: "Venues & Facilities",
  description:
    "Explore KCC's venues — the 2,600-seat Auditorium beneath the dome, conference halls, meeting rooms, pre-function and exhibition areas — and find the space that fits your event.",
  alternates: { canonical: "/venues" },
};

const walk = [
  { id: "aerial", title: "The complex", text: "The dome, the curved Radisson Blu and landscaped gardens, set at the Kimihurura Roundabout." },
  { id: "arrival-canopy", title: "Arrival", text: "A sweeping canopy shelters the drop-off at the Convention Centre entrance." },
  { id: "arrival-walkway", title: "The walkway", text: "A covered, planted walkway guides delegates toward registration." },
  { id: "kcc-entrance", title: "Main entrance", text: "Glass façades beneath the dome — easily dressed for each event's identity." },
  { id: "auditorium-summit", title: "The Auditorium", text: "Raked seating under a circular ceiling and ring chandelier." },
  { id: "auditorium-mop28", title: "Plenary formats", text: "Delegation-style seating with placards, screens and interpretation for diplomatic meetings." },
  { id: "dining-buffet", title: "Dining", text: "Catering for summit delegates beneath copper pendant lamps." },
  { id: "fountain-night", title: "After dark", text: "The forecourt fountains and the illuminated dome close the day." },
];

export default async function VenuesPage() {
  const venues = await getVenues();

  return (
    <>
      <PageHero
        eyebrow="Venues & facilities"
        title={
          <>
            Eighteen spaces. <em className="text-champagne-soft">One address.</em>
          </>
        }
        intro="From a 2,600-seat Auditorium beneath the dome to boardrooms for ten — every KCC venue is connected under one roof, served by one team."
        imageId="auditorium-plenary"
      />

      {/* Figures strip */}
      <section className="border-b border-ink/10 bg-ivory">
        <dl className="container-x grid grid-cols-2 md:grid-cols-4">
          {keyFigures.map((f, i) => (
            <div key={f.label} className={`py-10 ${i ? "md:border-l md:border-ink/10 md:pl-8" : ""} ${i % 2 ? "border-l border-ink/10 pl-6 md:pl-8" : ""}`}>
              <dd className="font-display text-5xl font-light">{f.value}</dd>
              <dt className="mt-2 text-sm text-stone">{f.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Finder */}
      <section className="bg-ivory py-24 md:py-32" aria-labelledby="finder-title">
        <div className="container-x">
          <div className="mb-14 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="eyebrow text-clay">Venue discovery</p>
              <h2 id="finder-title" className="display-lg mt-5">
                Find your <em>space.</em>
              </h2>
            </div>
            <p className="lede self-end text-stone lg:col-span-5 lg:col-start-8">
              Set your guest numbers and format. Solid bars show published capacities; lighter bars are reported figures our team will confirm.
            </p>
          </div>
          <VenueFinder venues={venues} />
        </div>
      </section>

      {/* Venue index */}
      <section className="bg-cream py-24 md:py-32" aria-labelledby="index-title">
        <div className="container-x">
          <h2 id="index-title" className="display-lg">
            The venues
          </h2>
          <div className="mt-16 space-y-24 md:space-y-32">
            {venues.map((v, i) => (
              <Reveal key={v.slug} className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-16`}>
                <div className={`relative aspect-[4/3] lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  {v.imageIds[0] ? (
                    <Photo id={v.imageIds[0]} sizes="(min-width:1024px) 58vw, 100vw" className="absolute inset-0" />
                  ) : (
                    <PendingImage label={`${v.name} photography — to be supplied by KCC`} className="absolute inset-0" />
                  )}
                </div>
                <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
                  <p className="eyebrow text-clay">
                    {String(i + 1).padStart(2, "0")} · {v.kicker}
                  </p>
                  <h3 className="display-md mt-4">{v.name}</h3>
                  <p className="mt-6 text-lg text-stone">{v.summary}</p>
                  <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
                    {v.capacities.slice(0, 2).map((c) => (
                      <div key={c.label} className="flex items-baseline justify-between gap-6 py-3 text-sm">
                        <dt className="text-stone">{c.label}</dt>
                        <dd className="text-right">
                          {c.value}
                          <StatusTag status={c.status} className="ml-3" />
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <Link href={`/venues/${v.slug}`} className="group eyebrow mt-8 inline-flex items-center gap-3">
                    <span className="link-line pb-1">View {v.name}</span>
                    <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} aria-hidden />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual experience */}
      <section className="bg-ivory py-24 md:py-32" aria-labelledby="walk-title">
        <div className="container-x">
          <div className="mb-12 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="eyebrow text-clay">Virtual experience</p>
              <h2 id="walk-title" className="display-lg mt-5">
                Walk <em>the venue.</em>
              </h2>
            </div>
            <p className="self-end text-stone lg:col-span-5 lg:col-start-8">
              A photographic journey through KCC in the order a delegate experiences it — using authentic photographs of the venue. Use the arrows or your
              keyboard to move between stops. A 360° tour will be added when licensed panoramic imagery is available.
            </p>
          </div>
          <Walkthrough stops={walk.map((w) => ({ title: w.title, text: w.text, image: getMedia(w.id) }))} />
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className="scroll-mt-24 border-t border-ink/10 bg-ivory py-24 md:py-32" aria-labelledby="compare-title">
        <div className="container-x">
          <p className="eyebrow text-clay">Compare</p>
          <h2 id="compare-title" className="display-lg mt-5 mb-12">
            Side <em>by side.</em>
          </h2>
          <VenueCompare venues={venues} />
          <p className="mt-8 max-w-2xl text-xs text-stone">
            Figures marked &ldquo;reported&rdquo; come from third-party venue profiles and are confirmed by the KCC events team. Detailed floor plans,
            dimensions and technical riders are provided with your proposal.
          </p>
        </div>
      </section>

      <section className="bg-ink text-ivory">
        <ImigongoBand className="text-champagne/40" height={14} />
        <div className="container-x flex flex-col justify-between gap-10 py-20 md:flex-row md:items-center">
          <h2 className="display-md max-w-2xl">
            Need floor plans or a technical rider? <em className="text-champagne-soft">Ask our events team.</em>
          </h2>
          <Button href="/host-an-event#inquiry" variant="light">
            Request a proposal
          </Button>
        </div>
      </section>
    </>
  );
}
