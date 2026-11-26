import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Reveal } from "@/components/ui/Reveal";
import { Photo, TextLink } from "@/components/ui/Primitives";
import { BasketRings, DomeRings } from "@/components/ui/Decor";
import { eventTypes, services } from "@/content/editorial";
import { site } from "@/content/site";
import { getFaqs, getVenues } from "@/lib/content";

export const metadata: Metadata = {
  title: "Host an Event",
  description:
    "Plan your conference, summit, exhibition, gala or cultural event at Kigali Convention Centre. Request a tailored proposal from the KCC events team.",
  alternates: { canonical: "/host-an-event" },
};

const typeImages: Record<string, string> = {
  conference: "auditorium-summit",
  corporate: "auditorium-podium",
  exhibition: "kcc-entrance",
  gala: "dining-hall",
  cultural: "performance",
  hybrid: "auditorium-session",
};

const steps = [
  { t: "Inquiry", d: "Share your dates, numbers and requirements through the form below." },
  { t: "Proposal", d: "The events team reviews availability and recommends spaces, layouts and services." },
  { t: "Site visit", d: "Visit the venue with the team and refine the plan together." },
  { t: "Agreement", d: "Your booking is confirmed only once terms are agreed and the contract is signed." },
  { t: "Delivery", d: "Coordination, technical production and hospitality through to the final session." },
];

export default async function HostPage() {
  const [venues, faqs] = await Promise.all([getVenues(), getFaqs()]);

  return (
    <>
      <PageHero
        eyebrow="Host an event"
        title={
          <>
            Your gathering, <em className="text-champagne-soft">our stage.</em>
          </>
        }
        intro="For international associations, governments and corporations: one venue, one team and the whole of Rwanda's hospitality behind your event."
        imageId="auditorium-summit"
      />

      {/* Event types — alternating editorial strips */}
      <section className="bg-ivory py-24 md:py-32" aria-labelledby="types-title">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12">
            <h2 id="types-title" className="display-lg lg:col-span-6">
              What we <em>host.</em>
            </h2>
            <p className="lede self-end text-stone lg:col-span-5 lg:col-start-8">
              KCC has welcomed diplomatic summits, scientific congresses, trade exhibitions and cultural performances. Each is planned around its own
              rhythm.
            </p>
          </div>
          <div className="mt-20 grid gap-x-8 gap-y-20 md:grid-cols-2 lg:grid-cols-3">
            {eventTypes.map((t, i) => (
              <Reveal key={t.id} delay={(i % 3) * 0.08} className={`scroll-mt-28 ${i % 3 === 1 ? "lg:mt-24" : ""}`}>
                <article id={t.id}>
                  <Photo id={typeImages[t.id]} sizes="(min-width:1024px) 30vw, (min-width:768px) 45vw, 100vw" className="aspect-[4/5]" />
                  <p className="eyebrow mt-6 text-clay">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="display-sm mt-3">{t.title}</h3>
                  <p className="mt-3 text-stone">{t.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative overflow-hidden bg-cream py-24 md:py-32" aria-labelledby="services-title">
        <BasketRings className="pointer-events-none absolute -right-40 -top-24 w-[600px] text-sand" rings={7} />
        <div className="container-x relative grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-clay">Event services</p>
            <h2 id="services-title" className="display-lg mt-5">
              Everything, <em>in-house.</em>
            </h2>
          </div>
          <dl className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
            {services.map((s) => (
              <div key={s.title} className="border-t border-ink/15 py-8">
                <dt className="font-display text-2xl">{s.title}</dt>
                <dd className="mt-3 text-stone">{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Process */}
      <section className="bg-ivory py-24 md:py-32" aria-labelledby="process-title">
        <div className="container-x">
          <h2 id="process-title" className="display-lg">
            From inquiry <em>to opening session.</em>
          </h2>
          <ol className="mt-16 grid gap-px bg-ink/10 md:grid-cols-5">
            {steps.map((s, i) => (
              <li key={s.t} className="bg-ivory p-6 md:p-8">
                <p className="font-display text-6xl font-light italic text-clay">{i + 1}</p>
                <h3 className="mt-6 text-lg">{s.t}</h3>
                <p className="mt-2 text-sm text-stone">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Inquiry */}
      <section id="inquiry" className="relative scroll-mt-20 overflow-hidden bg-ink py-24 text-ivory md:py-36" aria-labelledby="inquiry-title">
        <DomeRings className="pointer-events-none absolute -left-40 bottom-0 w-[640px] text-ivory/[0.05]" rings={12} />
        <div className="container-x relative grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-champagne">Request a proposal</p>
            <h2 id="inquiry-title" className="display-lg mt-5">
              Tell us <em className="text-champagne-soft">about your event.</em>
            </h2>
            <p className="mt-8 text-ivory/70">
              Three short steps. The more you share, the more precise our proposal. Your inquiry is a request for availability and options — not a
              booking.
            </p>
            <div className="relative mt-12 hidden aspect-[4/5] lg:block">
              <Photo id="dome-night" sizes="30vw" className="absolute inset-0" />
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Suspense fallback={<div className="h-96" aria-hidden />}>
              <InquiryForm venues={venues.map((v) => ({ slug: v.slug, name: v.name }))} />
            </Suspense>
          </div>
        </div>
      </section>

      {/* FAQ + RCB */}
      <section className="bg-ivory py-24 md:py-32" aria-labelledby="faq-title">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="faq-title" className="display-md">
              Planner questions
            </h2>
            <div className="mt-10 border-l border-champagne pl-6">
              <p className="eyebrow text-clay">Bidding for a congress?</p>
              <p className="mt-3 text-stone">
                The {site.partners.bureau.name} supports associations and organisers bidding to bring international events to Rwanda.
              </p>
              <TextLink href={site.partners.bureau.url} external className="mt-4">
                Visit rcb.rw
              </TextLink>
            </div>
          </div>
          <div className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-7 lg:col-start-6">
            {faqs
              .filter((f) => f.topic === "Events" || f.topic === "Hotel")
              .map((f) => (
                <details key={f.q} className="group py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-2xl font-light text-clay transition-transform duration-300 group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="mt-4 max-w-2xl text-stone">{f.a}</p>
                </details>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
