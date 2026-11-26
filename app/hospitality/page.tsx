import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal, Unveil } from "@/components/ui/Reveal";
import { Button, PendingImage, Photo, SourceLink } from "@/components/ui/Primitives";
import { BasketRings, ImigongoBand } from "@/components/ui/Decor";
import { hotel, outlets } from "@/content/hospitality";

export const metadata: Metadata = {
  title: "Hospitality & Accommodation",
  description:
    "Stay at the Radisson Blu Hotel & Convention Centre, Kigali — 292 rooms connected to KCC — and dine at Filini Restaurant and Piazza Bar.",
  alternates: { canonical: "/hospitality" },
};

export default function HospitalityPage() {
  return (
    <>
      <PageHero
        eyebrow="Hospitality & accommodation"
        title={
          <>
            Rest within <em className="text-champagne-soft">the weave.</em>
          </>
        }
        intro="A hotel wrapped in a basket-inspired façade, steps from the plenary hall — and Kigali's warmth in every detail."
        imageId="hotel-weave"
      />

      {/* Hotel */}
      <section className="bg-ivory py-24 md:py-32" aria-labelledby="hotel-title">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow text-clay">Operated by {hotel.operator}</p>
            <h2 id="hotel-title" className="display-lg mt-5">
              Radisson Blu Hotel <em>&amp; Convention Centre.</em>
            </h2>
            <p className="lede mt-8 text-stone">{hotel.intro}</p>
            <dl className="mt-12 grid grid-cols-3 border-y border-ink/10">
              <div className="py-6 pr-4">
                <dt className="text-sm text-stone">Rooms</dt>
                <dd className="mt-1 font-display text-5xl font-light">{hotel.rooms}</dd>
              </div>
              <div className="border-l border-ink/10 py-6 pl-5 pr-4">
                <dt className="text-sm text-stone">Floors</dt>
                <dd className="mt-1 font-display text-5xl font-light">{hotel.floors}</dd>
              </div>
              <div className="border-l border-ink/10 py-6 pl-5">
                <dt className="text-sm text-stone">To KCC</dt>
                <dd className="mt-3 text-lg leading-tight">Directly connected</dd>
              </div>
            </dl>
            <SourceLink source={hotel.source} className="mt-3 inline-block" />
            <div className="mt-12 flex flex-wrap gap-4">
              <Button href={hotel.bookingUrl} external>
                Check availability
              </Button>
            </div>
            <p className="mt-5 max-w-md text-xs text-stone">
              Reservations, rates and guest services are managed by the hotel. Room blocks for events can be coordinated through the KCC events team.
            </p>
          </div>
          <div className="relative lg:col-span-5 lg:col-start-8">
            <Unveil className="relative aspect-[3/4]">
              <Photo id="hotel-facade" sizes="(min-width:1024px) 40vw, 100vw" className="absolute inset-0" />
            </Unveil>
          </div>
        </div>
      </section>

      {/* Distinction */}
      <section className="bg-ink text-ivory" aria-labelledby="who-title">
        <ImigongoBand className="text-champagne/40" height={14} />
        <div className="container-x py-24 md:py-28">
          <h2 id="who-title" className="display-md max-w-3xl">
            Who looks after <em className="text-champagne-soft">what.</em>
          </h2>
          <div className="mt-14 grid gap-px bg-ivory/10 md:grid-cols-2">
            <div className="bg-ink p-8 md:p-10">
              <p className="eyebrow text-champagne">Convention centre services</p>
              <ul className="mt-6 space-y-3 text-ivory/80">
                <li>Venue hire, layouts and event coordination</li>
                <li>Technical and audiovisual support</li>
                <li>Event catering, receptions and banquets</li>
                <li>Business Class Lounge &amp; Auditorium Club</li>
              </ul>
            </div>
            <div className="bg-ink p-8 md:p-10">
              <p className="eyebrow text-champagne">Hotel-operated services</p>
              <ul className="mt-6 space-y-3 text-ivory/80">
                <li>Guest rooms and suites</li>
                <li>Filini Restaurant and Piazza Bar</li>
                <li>Leisure facilities and guest services</li>
                <li>Room reservations and rates</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Dining */}
      <section className="relative overflow-hidden bg-cream py-24 md:py-32" aria-labelledby="dining-title">
        <BasketRings className="pointer-events-none absolute -left-40 bottom-0 w-[560px] text-sand" rings={7} />
        <div className="container-x relative">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 id="dining-title" className="display-lg lg:col-span-6">
              Dining <em>&amp; gathering.</em>
            </h2>
            <p className="lede self-end text-stone lg:col-span-5 lg:col-start-8">
              From working lunches for summit delegations to a quiet glass at sunset over Kigali.
            </p>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-12">
            <Photo id="dining-buffet" sizes="(min-width:768px) 58vw, 100vw" className="aspect-[4/3] md:col-span-7" />
            <Photo id="dining-lunch" sizes="(min-width:768px) 42vw, 100vw" className="aspect-[4/3] md:col-span-5 md:mt-24" />
          </div>
          <ul className="mt-20 grid gap-x-12 md:grid-cols-2">
            {outlets.map((o) => (
              <Reveal as="li" key={o.name} className="border-t border-ink/15 py-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-3xl">{o.name}</h3>
                  <span className="eyebrow shrink-0 text-clay">{o.operator === "hotel" ? "Hotel" : "Convention centre"}</span>
                </div>
                <p className="eyebrow mt-2 text-stone">{o.style}</p>
                <p className="mt-4 text-stone">{o.text}</p>
                {o.url && (
                  <a href={o.url} target="_blank" rel="noopener noreferrer" className="eyebrow link-line mt-5 inline-flex items-center gap-1.5 pb-0.5">
                    Visit the hotel website <ArrowUpRight className="size-3.5" strokeWidth={1.25} aria-hidden />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Hotel photography placeholder */}
      <section className="bg-ivory py-24" aria-labelledby="rooms-title">
        <div className="container-x grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 id="rooms-title" className="display-md">
              Rooms &amp; <em>leisure.</em>
            </h2>
            <p className="mt-6 text-stone">
              Rooms look out over the convention centre, the pool or the city. For current room categories, leisure facilities and rates, please refer to the
              hotel directly.
            </p>
            <Button href={hotel.bookingUrl} variant="outline" external className="mt-8">
              Rooms at Radisson Blu
            </Button>
          </div>
          <PendingImage label="Guest room & leisure photography — licensed images to be supplied by Radisson Blu" className="aspect-[16/10] md:col-span-7" />
        </div>
      </section>
    </>
  );
}
