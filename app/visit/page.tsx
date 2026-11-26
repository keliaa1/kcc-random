import type { Metadata } from "next";
import { ArrowUpRight, Car, Plane, Accessibility, Bus, BedDouble, CalendarDays } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { MapEmbed, directionsUrl } from "@/components/sections/Location";
import { Reveal } from "@/components/ui/Reveal";
import { Button, Photo, TextLink } from "@/components/ui/Primitives";
import { ImigongoBand, Lozenge } from "@/components/ui/Decor";
import { kigaliHighlights } from "@/content/editorial";
import { hotel } from "@/content/hospitality";
import { site } from "@/content/site";
import { getFaqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Visit KCC & Kigali",
  description:
    "Plan your visit to Kigali Convention Centre: location and map, directions from Kigali International Airport, parking, accessibility, transport, delegate guide and Kigali highlights.",
  alternates: { canonical: "/visit" },
};

const practical = [
  {
    icon: Plane,
    t: "From Kigali International Airport",
    d: "KCC is around 5–6 km from KGL by road. Taxis are available at the airport, and large events often arrange dedicated delegate transfers — check with your organiser.",
  },
  {
    icon: Car,
    t: "Parking",
    d: "On-site parking is located within the KCC compound. During major summits, access and parking may be controlled by event security — follow your organiser's instructions.",
  },
  {
    icon: Bus,
    t: "Getting around",
    d: "Taxis, ride-hailing and moto-taxis (with mandatory helmets) are common across Kigali, and public buses serve the main roads around the Kimihurura Roundabout.",
  },
  {
    icon: Accessibility,
    t: "Accessibility",
    d: "Tell us about mobility, sensory or dietary requirements when you inquire or register, so the team can plan arrival, seating and services around you. Detailed accessibility information is available on request.",
  },
  {
    icon: BedDouble,
    t: "Nearby accommodation",
    d: `The ${hotel.rooms}-room Radisson Blu is directly connected to KCC. Kigali's other international hotels are a short drive away; organisers can coordinate room blocks.`,
  },
  {
    icon: CalendarDays,
    t: "Umuganda & car-free days",
    d: "On the last Saturday morning of each month, Rwanda observes Umuganda community work and traffic is limited. Kigali also hosts regular car-free days on selected roads — plan transfers accordingly.",
  },
];

const delegate = [
  ["Currency", "Rwandan franc (RWF). Cards are widely accepted at hotels and larger venues."],
  ["Power", "230 V · Type C and Type J sockets"],
  ["Languages", "Kinyarwanda, English, French, Kiswahili"],
  ["Time zone", "Central Africa Time (UTC+2), no daylight saving"],
  ["Climate", "Mild all year at around 1,500 m altitude; rainy seasons roughly March–May and October–December"],
  ["Entry", "Requirements depend on nationality — check the official immigration website before you travel"],
] as const;

export default async function VisitPage() {
  const faqs = (await getFaqs()).filter((f) => f.topic === "Visiting" || f.topic === "Delegates");

  return (
    <>
      <PageHero
        eyebrow="Visit KCC"
        title={
          <>
            Arrive in Kigali, <em className="text-champagne-soft">feel at home.</em>
          </>
        }
        intro="Everything delegates and visitors need to reach KCC — and to make the most of Rwanda's capital beyond the conference hall."
        imageId="dome-green"
      />

      {/* Location */}
      <section className="bg-ivory py-24 md:py-32" aria-labelledby="where-title">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-clay">Location</p>
            <h2 id="where-title" className="display-md mt-5">
              Kimihurura <em>Roundabout.</em>
            </h2>
            <address className="mt-8 not-italic text-lg leading-relaxed text-stone">
              {site.address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <p className="mt-4 text-sm text-stone">GPS: 1°57′17″S, 30°05′38″E</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href={directionsUrl()} external>
                Get directions
              </Button>
            </div>
          </div>
          <MapEmbed className="aspect-[4/3] lg:col-span-8 lg:aspect-auto lg:min-h-[32rem]" />
        </div>
      </section>

      {/* Practical */}
      <section className="bg-cream py-24 md:py-32" aria-labelledby="practical-title">
        <div className="container-x">
          <h2 id="practical-title" className="display-lg">
            Getting here <em>&amp; around.</em>
          </h2>
          <div className="mt-16 grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {practical.map(({ icon: Icon, t, d }, i) => (
              <Reveal key={t} delay={(i % 3) * 0.06} className="border-t border-ink/15 pt-8">
                <Icon className="size-6 text-clay" strokeWidth={1} aria-hidden />
                <h3 className="mt-6 font-display text-2xl">{t}</h3>
                <p className="mt-3 text-stone">{d}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <Photo id="arrival-canopy" sizes="(min-width:768px) 50vw, 100vw" className="aspect-[16/10]" />
            <Photo id="parking" sizes="(min-width:768px) 50vw, 100vw" className="aspect-[16/10]" />
          </div>
        </div>
      </section>

      {/* Delegate guide */}
      <section className="bg-ivory py-24 md:py-32" aria-labelledby="guide-title">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-clay">Delegate guide</p>
            <h2 id="guide-title" className="display-md mt-5">
              Rwanda <em>at a glance.</em>
            </h2>
            <TextLink href="https://www.migration.gov.rw/" external className="mt-8">
              Official entry requirements
            </TextLink>
          </div>
          <dl className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-7 lg:col-start-6">
            {delegate.map(([k, v]) => (
              <div key={k} className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr]">
                <dt className="eyebrow pt-1 text-clay">{k}</dt>
                <dd className="text-lg">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Kigali experience */}
      <section id="kigali" className="scroll-mt-20 bg-ink text-ivory" aria-labelledby="kigali-title">
        <div className="relative h-[70svh] min-h-[420px]">
          <Photo id="kigali-skyline" sizes="100vw" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/55 to-ink" />
          <div className="container-x absolute inset-x-0 bottom-0 pb-14">
            <p className="eyebrow text-champagne-soft">The Kigali experience</p>
            <h2 id="kigali-title" className="display-xl mt-5 max-w-4xl">
              A city <em className="text-champagne-soft">of a thousand hills.</em>
            </h2>
          </div>
        </div>
        <div className="container-x grid gap-16 py-20 lg:grid-cols-12">
          <p className="lede text-ivory/75 lg:col-span-5">
            Kigali spreads across green ridges and valleys — orderly, safe-feeling and walkable in its neighbourhoods, with a lively food, art and
            coffee culture. Give yourself a day before or after your event.
          </p>
          <ul className="grid gap-x-12 sm:grid-cols-2 lg:col-span-7">
            {kigaliHighlights.map((h) => (
              <li key={h.name} className="border-t border-ivory/15 py-6">
                <h3 className="font-display text-2xl">
                  {h.url ? (
                    <a href={h.url} target="_blank" rel="noopener noreferrer" className="link-line inline-flex items-center gap-2">
                      {h.name} <ArrowUpRight className="size-4 text-champagne" strokeWidth={1.25} aria-hidden />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    h.name
                  )}
                </h3>
                <p className="mt-2 text-sm text-ivory/65">{h.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4">
          {["kigali-dusk", "kigali-view", "rwanda-hills", "kigali-night"].map((id) => (
            <Photo key={id} id={id} sizes="25vw" className="aspect-square" />
          ))}
        </div>
        <ImigongoBand className="text-champagne/40" height={14} />
      </section>

      {/* FAQs */}
      <section className="bg-ivory py-24 md:py-32" aria-labelledby="vfaq-title">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="vfaq-title" className="display-md">
              Visitor <em>questions.</em>
            </h2>
            <Lozenge className="mt-10 max-w-[12rem] text-champagne" />
          </div>
          <div className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-7 lg:col-start-6">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-2xl font-light text-clay transition-transform duration-300 group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl text-stone">
                  {f.a}
                  {f.q.startsWith("Do I need a visa") && (
                    <>
                      {" "}
                      <a href="https://www.migration.gov.rw/" target="_blank" rel="noopener noreferrer" className="link-line text-ink">
                        migration.gov.rw ↗
                      </a>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
