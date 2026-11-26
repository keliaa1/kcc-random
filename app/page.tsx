import Link from "next/link";
import { HomeHero } from "@/components/sections/HomeHero";
import { ArchitectureStory } from "@/components/sections/ArchitectureStory";
import { CapabilityList } from "@/components/sections/CapabilityList";
import { LocationSection } from "@/components/sections/Location";
import { VenueFinder } from "@/components/venues/VenueFinder";
import { HomeEvents } from "@/components/events/HomeEvents";
import { Filmstrip } from "@/components/gallery/Filmstrip";
import { Reveal, Unveil } from "@/components/ui/Reveal";
import { Button, Photo, SourceLink, TextLink } from "@/components/ui/Primitives";
import { BasketRings, DomeRings, ImigongoBand, Lozenge } from "@/components/ui/Decor";
import { architectureChapters, eventTypes, whyKigali } from "@/content/editorial";
import { keyFigures } from "@/content/venues";
import { hotel } from "@/content/hospitality";
import { site } from "@/content/site";
import { getEvents, getMedia, getVenues } from "@/lib/content";

const capabilityImages: Record<string, string> = {
  conference: "auditorium-summit",
  corporate: "auditorium-podium",
  exhibition: "kcc-entrance",
  gala: "dining-hall",
  cultural: "performance",
  hybrid: "auditorium-session",
};

export default async function HomePage() {
  const [venues, events] = await Promise.all([getVenues(), getEvents()]);
  const eventImages = Object.fromEntries(events.filter((e) => e.imageId).map((e) => [e.imageId!, getMedia(e.imageId!)]));

  return (
    <>
      {/* 1 · Hero */}
      <HomeHero day={getMedia("dome-garden")} night={getMedia("dome-dusk")} />

      {/* 2 · Introduction — quiet, editorial */}
      <section id="introduction" className="relative overflow-hidden bg-ivory py-28 md:py-44">
        <BasketRings className="pointer-events-none absolute -left-40 top-24 w-[520px] text-sand/70" rings={7} />
        <div className="container-x relative grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-clay">Murakaza neza · Welcome</p>
            <h2 className="display-lg mt-6">
              Rwanda&rsquo;s meeting place <em className="text-clay">for the world.</em>
            </h2>
            <div className="mt-10 grid gap-8 text-stone md:grid-cols-2">
              <p className="lede">
                Opened in 2016 at the Kimihurura Roundabout, Kigali Convention Centre unites an iconic domed auditorium, flexible conference halls
                and meeting rooms, and a connected Radisson Blu hotel within one landscaped complex.
              </p>
              <p>
                Eighteen distinct venues host more than 5,000 delegates at a time — from the 27th African Union Summit and CHOGM to the WTTC Global
                Summit. It is where Rwanda receives the world, and where the world discovers Rwanda.
              </p>
            </div>
            <div className="mt-12 flex flex-wrap gap-8">
              <TextLink href="/about">Our story</TextLink>
              <TextLink href="/venues">Explore the venues</TextLink>
            </div>
          </Reveal>
          <div className="relative lg:col-span-5">
            <Unveil className="relative ml-auto aspect-[3/4] w-[78%]">
              <Photo id="dome-lawn" sizes="(min-width:1024px) 32vw, 78vw" className="absolute inset-0" />
            </Unveil>
            <Unveil delay={0.2} className="absolute -bottom-16 left-0 aspect-[4/3] w-[52%] border-[10px] border-ivory">
              <Photo id="dome-construction" sizes="(min-width:1024px) 20vw, 50vw" className="absolute inset-0" credit={false} />
            </Unveil>
            <p className="absolute -bottom-24 left-0 text-[11px] text-stone">The dome under construction · © leesean, CC BY-SA 2.0</p>
          </div>
        </div>
      </section>

      {/* 3 · Architecture story — interactive, midnight */}
      <ArchitectureStory chapters={architectureChapters.map((c) => ({ ...c, image: getMedia(c.imageId) }))} />

      {/* 4 · Key figures — typographic band */}
      <section className="bg-cream" aria-labelledby="figures-title">
        <ImigongoBand className="text-clay/40" height={14} />
        <div className="container-x py-24 md:py-32">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="figures-title" className="display-md max-w-xl">
              Scale that <em>never overwhelms.</em>
            </h2>
            <p className="max-w-sm text-sm text-stone">Headline figures published by Rwanda&rsquo;s tourism and convention authorities.</p>
          </div>
          <dl className="mt-16 grid grid-cols-2 border-t border-ink/15 lg:grid-cols-4">
            {keyFigures.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.08} className={`border-b border-ink/15 py-10 pr-6 lg:border-b-0 ${i > 0 ? "lg:border-l lg:pl-10" : ""} ${i % 2 ? "border-l pl-6 lg:pl-10" : ""}`}>
                <dd className="font-display text-[clamp(3.5rem,7vw,6.5rem)] font-light leading-none">{f.value}</dd>
                <dt className="mt-5">
                  <span className="block text-base">{f.label}</span>
                  <span className="mt-1 block text-sm text-stone">{f.note}</span>
                </dt>
                <SourceLink source={f.source} className="mt-4 inline-block" />
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* 5 · Featured facilities + venue discovery */}
      <section className="bg-ivory py-28 md:py-40" aria-labelledby="venues-title">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow text-clay">Venues & facilities</p>
              <h2 id="venues-title" className="display-lg mt-5">
                From boardroom <em>to beneath the dome.</em>
              </h2>
              <p className="lede mt-8 text-stone">
                A 2,600-seat Auditorium, large conference halls, intimate meeting rooms and transformable pre-function space. Tell us your numbers —
                we&rsquo;ll show you where they fit.
              </p>
            </Reveal>
            <Unveil className="relative aspect-[16/10] lg:col-span-7">
              <Photo id="auditorium-summit" sizes="(min-width:1024px) 58vw, 100vw" className="absolute inset-0" />
            </Unveil>
          </div>
          <div className="mt-20">
            <VenueFinder venues={venues} compact />
          </div>
          <div className="mt-14 flex flex-wrap gap-4">
            <Button href="/venues">Discover all venues</Button>
            <Button href="/venues#compare" variant="outline">
              Compare spaces
            </Button>
          </div>
        </div>
      </section>

      {/* 6 · Event hosting capabilities */}
      <section className="border-t border-ink/10 bg-ivory pb-28 pt-24 md:pb-40" aria-labelledby="cap-title">
        <div className="container-x">
          <div className="mb-16 grid gap-8 lg:grid-cols-12">
            <h2 id="cap-title" className="display-lg lg:col-span-6">
              Every kind <em>of gathering.</em>
            </h2>
            <p className="lede self-end text-stone lg:col-span-5 lg:col-start-8">
              Plenaries, parallel tracks, exhibitions, banquets and performances — planned and delivered by one team, in one building.
            </p>
          </div>
          <CapabilityList items={eventTypes.map((t) => ({ ...t, image: getMedia(capabilityImages[t.id]) }))} />
        </div>
      </section>

      {/* 7 · Events */}
      <section className="relative overflow-hidden bg-night py-28 text-ivory md:py-40" aria-labelledby="events-title">
        <DomeRings className="pointer-events-none absolute -left-32 -top-20 w-[560px] text-ivory/[0.05]" rings={12} />
        <div className="container-x relative">
          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-champagne">Events</p>
              <h2 id="events-title" className="display-lg mt-5">
                On the horizon.
              </h2>
            </div>
            <TextLink href="/events" className="text-champagne-soft">
              All events
            </TextLink>
          </div>
          <HomeEvents events={events} images={eventImages} buildDate={site.contentReviewed} />
        </div>
      </section>

      {/* 8 · Hospitality — split composition */}
      <section className="bg-ivory" aria-labelledby="stay-title">
        <div className="grid lg:grid-cols-12">
          <div className="relative min-h-[60svh] lg:col-span-7 lg:min-h-[92svh]">
            <Photo id="hotel-weave" sizes="(min-width:1024px) 58vw, 100vw" className="absolute inset-0" />
          </div>
          <div className="flex flex-col justify-center px-[var(--gutter)] py-24 lg:col-span-5 lg:px-16 xl:px-24">
            <Reveal>
              <p className="eyebrow text-clay">Hospitality & accommodation</p>
              <h2 id="stay-title" className="display-lg mt-5">
                Stay <em>in the weave.</em>
              </h2>
              <p className="lede mt-8 text-stone">{hotel.intro}</p>
              <Lozenge className="my-10 text-champagne" />
              <dl className="grid grid-cols-2 gap-8">
                <div>
                  <dt className="eyebrow text-stone">Guest rooms</dt>
                  <dd className="mt-2 font-display text-5xl font-light">{hotel.rooms}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-stone">Dining</dt>
                  <dd className="mt-3 leading-snug">Filini Restaurant · Piazza Bar · Business Class Lounge</dd>
                </div>
              </dl>
              <div className="mt-12 flex flex-wrap gap-4">
                <Button href="/hospitality">Hospitality at KCC</Button>
                <Button href={hotel.bookingUrl} variant="outline" external>
                  Book the hotel
                </Button>
              </div>
              <p className="mt-6 text-xs text-stone">The hotel is operated by Radisson Hotel Group; reservations are made directly with the hotel.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 9 · Why Kigali */}
      <section className="relative bg-ink text-ivory" aria-labelledby="why-title">
        <div className="relative h-[56svh] min-h-[380px]">
          <Photo id="kigali-dusk" sizes="100vw" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/20 to-ink" />
          <div className="container-x absolute inset-x-0 bottom-0 pb-12">
            <p className="eyebrow text-champagne-soft">Why Kigali · Why KCC</p>
            <h2 id="why-title" className="display-xl mt-5 max-w-4xl">
              A capital <em className="text-champagne-soft">worth the journey.</em>
            </h2>
          </div>
        </div>
        <div className="container-x grid gap-x-16 gap-y-14 pb-28 pt-16 md:grid-cols-2 md:pb-36">
          {whyKigali.map((w, i) => (
            <Reveal key={w.title} delay={(i % 2) * 0.1} className="grid grid-cols-[3.5rem_1fr] border-t border-ivory/15 pt-8">
              <span className="font-display text-3xl italic text-champagne">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="display-sm">{w.title}</h3>
                <p className="mt-4 text-ivory/70">{w.text}</p>
              </div>
            </Reveal>
          ))}
          <div className="md:col-span-2">
            <TextLink href="/visit#kigali" className="text-champagne-soft">
              Discover Kigali for delegates
            </TextLink>
          </div>
        </div>
      </section>

      {/* 10 · Gallery filmstrip */}
      <section className="bg-ivory py-28 md:py-36" aria-labelledby="gallery-title">
        <div className="container-x mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 id="gallery-title" className="display-lg">
            Through <em>the lens.</em>
          </h2>
          <TextLink href="/gallery">Open the gallery</TextLink>
        </div>
        <Filmstrip items={["dome-night", "aerial", "auditorium-mop28", "fountain-night", "performance", "dome-day", "arrival-canopy", "kigali-skyline"].map(getMedia)} />
      </section>

      {/* 11 · Inquiry CTA */}
      <section className="relative overflow-hidden bg-ink text-ivory" aria-labelledby="cta-title">
        <Photo id="fountain-night" sizes="100vw" className="!absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/20" />
        <div className="container-x relative py-32 md:py-48">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-champagne">Host your event</p>
            <h2 id="cta-title" className="display-xl mt-6">
              Bring the world <em className="text-champagne-soft">to Kigali.</em>
            </h2>
            <p className="lede mt-8 max-w-xl text-ivory/80">
              Share your dates, numbers and ambitions. Our events team will review availability and prepare a tailored proposal.
            </p>
            <div className="mt-12 flex flex-wrap gap-4">
              <Button href="/host-an-event#inquiry" variant="light">
                Request a proposal
              </Button>
              <Button href="/venues" variant="ghost">
                Explore our venues
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 12 · Location */}
      <LocationSection />

      <div className="border-t border-ink/10 bg-ivory">
        <p className="container-x py-6 text-xs text-stone">
          Facts on this site were reviewed against public sources in November 2026.{" "}
          <Link href="/credits" className="link-line">
            Sources &amp; photography credits
          </Link>
          .
        </p>
      </div>
    </>
  );
}
