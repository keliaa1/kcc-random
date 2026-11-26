import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ArchitectureStory } from "@/components/sections/ArchitectureStory";
import { Reveal, Unveil } from "@/components/ui/Reveal";
import { Button, Photo, StatusTag } from "@/components/ui/Primitives";
import { BasketRings, DomeRings, ImigongoBand } from "@/components/ui/Decor";
import { architectureChapters, milestones } from "@/content/editorial";
import { getMedia } from "@/lib/content";

export const metadata: Metadata = {
  title: "About KCC",
  description:
    "The story of Kigali Convention Centre — a dome inspired by the King's Palace, a hotel wrapped in a woven-basket façade, and Rwanda's stage for international gatherings since 2016.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Kigali Convention Centre"
        title={
          <>
            Built in Rwanda&rsquo;s <em className="text-champagne-soft">own language.</em>
          </>
        }
        intro="A landmark at the Kimihurura Roundabout where heritage forms meet international standards — and where Rwanda welcomes the world."
        imageId="aerial"
      />

      {/* Our story */}
      <section className="bg-ivory py-28 md:py-40" aria-labelledby="story-title">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-clay">Our story</p>
            <h2 id="story-title" className="display-md mt-5">
              From a shared ambition to <em>a national landmark.</em>
            </h2>
          </div>
          <Reveal className="space-y-6 text-lg leading-relaxed text-stone lg:col-span-6 lg:col-start-6">
            <p className="first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-ink">
              Construction of Kigali Convention Centre began in 2009, on a hill at the meeting of Kigali&rsquo;s main arteries. Completed in 2016 and
              officially launched that July, it gave Rwanda a venue equal to its ambitions: a place to host heads of state, global institutions,
              scientists, investors and artists.
            </p>
            <p>
              Its first months set the tone. The World Economic Forum on Africa and the 27th African Union Summit met here in 2016, and that October
              nations gathered beneath the dome agreed the Kigali Amendment to the Montreal Protocol — an environmental accord that now carries the
              city&rsquo;s name around the world.
            </p>
            <p>
              Today the complex brings together the domed Auditorium, conference halls and meeting rooms, and the connected Radisson Blu Hotel —
              eighteen venues able to host more than 5,000 delegates at once.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="relative overflow-hidden bg-cream py-28 md:py-36" aria-labelledby="purpose-title">
        <BasketRings className="pointer-events-none absolute -right-32 top-1/2 w-[560px] -translate-y-1/2 text-sand" rings={7} />
        <div className="container-x relative">
          <p className="eyebrow text-clay">Purpose</p>
          <h2 id="purpose-title" className="sr-only">
            Vision and mission
          </h2>
          <div className="mt-10 grid gap-16 md:grid-cols-2">
            <Reveal>
              <p className="eyebrow text-stone">Our vision</p>
              <p className="display-sm mt-5 max-w-lg">
                To be Africa&rsquo;s most distinctive meeting place — a venue where the continent&rsquo;s ideas meet the world&rsquo;s.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow text-stone">Our mission</p>
              <p className="display-sm mt-5 max-w-lg">
                To host every gathering with Rwandan warmth and international precision, and to share the best of Rwanda with every delegate.
              </p>
            </Reveal>
          </div>
          <p className="mt-14 max-w-xl text-xs text-stone">
            Draft positioning statements prepared for this website; to be confirmed by KCC management before publication.
          </p>
        </div>
      </section>

      {/* Architecture */}
      <ArchitectureStory chapters={architectureChapters.map((c) => ({ ...c, image: getMedia(c.imageId) }))} />

      {/* The dome explained */}
      <section className="bg-ivory py-28 md:py-40" aria-labelledby="dome-title">
        <div className="container-x grid items-center gap-16 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <DomeRings className="w-full text-ink" rings={9} />
            <div className="pointer-events-none absolute inset-0 grid grid-cols-2 text-[11px] uppercase tracking-[0.2em] text-clay" aria-hidden>
              <span className="self-start pt-[6%] text-right">Crown & mast ·</span>
              <span />
              <span className="self-center">· Overhanging rings</span>
              <span className="self-end pb-[2%] text-right">Auditorium beneath ·</span>
            </div>
          </div>
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <p className="eyebrow text-clay">The dome, explained</p>
            <h2 id="dome-title" className="display-md mt-5">
              Stacked rings, <em>a royal silhouette.</em>
            </h2>
            <p className="lede mt-8 text-stone">
              Seen from the roundabout, the dome is a stack of overhanging rings that narrow toward a slender mast — a contemporary reading of the
              conical, woven royal huts of the King&rsquo;s Palace at Nyanza. Beneath it sits the Auditorium, designed to reflect the palace interior.
            </p>
            <p className="mt-6 text-stone">
              By night each ring becomes a band of light. Lit in changing colours — at times the blue, yellow and green of Rwanda&rsquo;s flag — the
              dome is a beacon visible across Kigali&rsquo;s hills.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Cultural influence */}
      <section className="bg-ink text-ivory" aria-labelledby="culture-title">
        <ImigongoBand className="text-champagne/40" height={14} />
        <div className="container-x grid gap-16 py-28 md:py-36 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-champagne">Rwanda&rsquo;s cultural influence</p>
            <h2 id="culture-title" className="display-lg mt-5">
              Weave, pattern, <em className="text-champagne-soft">welcome.</em>
            </h2>
          </div>
          <div className="grid gap-12 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                t: "Agaseke",
                d: "The coiled, lidded basket — a symbol of hospitality and generosity — informs the hotel's ribboned façade.",
              },
              {
                t: "Imigongo",
                d: "Geometric relief art from eastern Rwanda, built in bold zigzags and lozenges, inspires the patterns used throughout this site.",
              },
              { t: "The King's Palace", d: "The royal residence at Nyanza and its conical huts are the reference for the dome and the Auditorium." },
              { t: "Umuco", d: "Culture lived, not displayed: Rwandan dance, music and cuisine bring the country into the events held here." },
            ].map((x, i) => (
              <Reveal key={x.t} delay={i * 0.06} className="border-t border-ivory/15 pt-6">
                <h3 className="font-display text-3xl">{x.t}</h3>
                <p className="mt-3 text-ivory/70">{x.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="relative h-[60svh]">
          <Photo id="performance" sizes="100vw" className="absolute inset-0" />
        </div>
      </section>

      {/* Role in business & tourism */}
      <section className="bg-ivory py-28 md:py-40" aria-labelledby="role-title">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <Unveil className="relative aspect-[4/5] lg:col-span-5">
            <Photo id="auditorium-mop28" sizes="(min-width:1024px) 40vw, 100vw" className="absolute inset-0" />
          </Unveil>
          <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
            <p className="eyebrow text-clay">International business & tourism</p>
            <h2 id="role-title" className="display-lg mt-5">
              A stage for <em>Rwanda&rsquo;s meetings economy.</em>
            </h2>
            <p className="lede mt-8 text-stone">
              KCC is the flagship venue in Rwanda&rsquo;s growth as a business-events destination — promoted to international
              congress, summit and exhibition organisers by the Rwanda Convention Bureau. Every delegate who comes for a conference is a potential returning visitor — to the gorillas of the
              Virungas, the savannah of Akagera or the forests of Nyungwe.
            </p>
            <div className="mt-10">
              <Button href="/host-an-event">Host an event</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="border-t border-ink/10 bg-ivory pb-28 md:pb-40" aria-labelledby="ms-title">
        <div className="container-x">
          <h2 id="ms-title" className="display-lg pt-24">
            Milestones
          </h2>
          <ol className="relative mt-16 border-l border-ink/15 md:ml-[8.5rem]">
            {milestones.map((m, i) => (
              <Reveal as="li" key={i} className="relative pb-14 pl-10 last:pb-0 md:pl-14">
                <span className="absolute -left-[5px] top-3 size-[9px] rotate-45 bg-clay" aria-hidden />
                <p className="font-display text-5xl font-light md:absolute md:-left-[8.5rem] md:top-0 md:w-28 md:text-right">{m.year}</p>
                <h3 className="mt-2 text-xl md:mt-1">{m.title}</h3>
                <p className="mt-2 max-w-xl text-stone">{m.text}</p>
                {m.status !== "verified" && <StatusTag status={m.status} className="mt-3" />}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Sustainability — honest placeholder */}
      <section className="bg-cream py-20" aria-labelledby="sus-title">
        <div className="container-x grid gap-8 md:grid-cols-12">
          <h2 id="sus-title" className="display-sm md:col-span-4">
            Sustainability &amp; responsible operations
          </h2>
          <p className="text-stone md:col-span-7 md:col-start-6">
            We publish only verified commitments. KCC&rsquo;s sustainability programme — energy, waste, sourcing and community initiatives — will be
            detailed here once confirmed by the operations team. Event organisers with specific sustainability requirements are welcome to include them
            in their inquiry.
          </p>
        </div>
      </section>
    </>
  );
}
