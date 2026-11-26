import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Button, PendingImage, Photo, SourceLink, StatusTag } from "@/components/ui/Primitives";
import { DomeRings, Lozenge } from "@/components/ui/Decor";
import { formatLabels } from "@/content/venues";
import { getVenue, getVenues } from "@/lib/content";

export async function generateStaticParams() {
  return (await getVenues()).map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: PageProps<"/venues/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const v = await getVenue(slug);
  if (!v) return {};
  return { title: v.name, description: v.summary, alternates: { canonical: `/venues/${v.slug}` } };
}

export default async function VenuePage({ params }: PageProps<"/venues/[slug]">) {
  const { slug } = await params;
  const [v, all] = await Promise.all([getVenue(slug), getVenues()]);
  if (!v) notFound();
  const idx = all.findIndex((x) => x.slug === v.slug);
  const next = all[(idx + 1) % all.length];

  return (
    <>
      <PageHero
        eyebrow={`Venues · ${v.kicker}`}
        title={v.name}
        intro={v.summary}
        imageId={v.imageIds[0]}
        variant={v.imageIds[0] ? "image" : "night"}
      >
        <Link href="/venues" className="eyebrow mt-10 inline-flex items-center gap-2 text-ivory/70 hover:text-ivory">
          <ArrowLeft className="size-3.5" strokeWidth={1.25} aria-hidden /> All venues
        </Link>
      </PageHero>

      <section className="bg-ivory py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <Reveal className="space-y-6 text-lg leading-relaxed text-stone lg:col-span-6">
            {v.description.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
            <Lozenge className="!my-12 text-champagne" />
            <h2 className="eyebrow text-clay">Highlights</h2>
            <ul className="grid gap-3 text-base text-ink sm:grid-cols-2">
              {v.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-clay" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

          <aside className="lg:col-span-5 lg:col-start-8" aria-labelledby="spec-title">
            <div className="border border-ink/15 p-8 md:p-10">
              <h2 id="spec-title" className="display-sm">
                Specification
              </h2>
              <dl className="mt-8 divide-y divide-ink/10">
                {v.capacities.map((c) => (
                  <div key={c.label} className="py-4">
                    <dt className="flex items-center justify-between gap-4 text-sm text-stone">
                      {c.label}
                      <StatusTag status={c.status} />
                    </dt>
                    <dd className="mt-1 font-display text-2xl">{c.value}</dd>
                    {c.source && <SourceLink source={c.source} className="mt-1 inline-block" />}
                  </div>
                ))}
                <div className="py-4">
                  <dt className="text-sm text-stone">Suitable formats</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {v.formats.map((f) => (
                      <span key={f} className="border border-ink/15 px-2.5 py-1 text-xs">
                        {formatLabels[f]}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="py-4">
                  <dt className="text-sm text-stone">Provided with your proposal</dt>
                  <dd className="mt-2 text-sm leading-relaxed">{v.onRequest.join(" · ")}</dd>
                </div>
              </dl>
              <Button href={`/host-an-event?venue=${v.slug}#inquiry`} className="mt-8 w-full justify-between">
                Inquire about this space
              </Button>
            </div>
          </aside>
        </div>
      </section>

      {/* Photography */}
      <section className="bg-ivory pb-24 md:pb-32" aria-label="Photography">
        <div className="container-x">
          {v.imageIds.length > 1 ? (
            <div className="grid gap-4 md:grid-cols-12 md:gap-6">
              {v.imageIds.slice(1).map((id, i) => (
                <Photo key={id} id={id} sizes="(min-width:768px) 50vw, 100vw" className={`aspect-[4/3] ${i === 0 ? "md:col-span-7 md:aspect-auto md:min-h-[28rem]" : "md:col-span-5"}`} />
              ))}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 md:gap-6">
              <PendingImage label={`${v.name}: interior photography to be supplied by KCC`} className="aspect-[4/3]" />
              <div className="relative flex aspect-[4/3] flex-col justify-end overflow-hidden bg-ink p-8 text-ivory">
                <DomeRings className="absolute -right-10 -top-10 w-80 text-champagne/25" />
                <p className="eyebrow text-champagne">Floor plan</p>
                <p className="mt-3 max-w-xs font-display text-2xl">Detailed plans and layouts are shared by the events team with your proposal.</p>
              </div>
            </div>
          )}
          {v.imageIds.length > 1 && (
            <div className="relative mt-6 flex flex-col justify-between gap-6 overflow-hidden bg-ink p-8 text-ivory md:flex-row md:items-center md:p-10">
              <DomeRings className="absolute -right-10 -top-16 w-72 text-champagne/20" />
              <div className="relative">
                <p className="eyebrow text-champagne">Floor plan</p>
                <p className="mt-3 max-w-xl font-display text-2xl">Detailed plans, layouts and technical riders are shared with your proposal.</p>
              </div>
              <Button href={`/host-an-event?venue=${v.slug}#inquiry`} variant="light" className="relative">
                Request plans
              </Button>
            </div>
          )}
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {v.sources.map((s) => (
              <SourceLink key={s.url} source={s} />
            ))}
          </div>
        </div>
      </section>

      <Link href={`/venues/${next.slug}`} className="group block border-t border-ink/10 bg-cream">
        <div className="container-x flex items-center justify-between gap-6 py-14">
          <div>
            <p className="eyebrow text-clay">Next venue</p>
            <p className="display-md mt-3 transition-all duration-500 group-hover:italic">{next.name}</p>
          </div>
          <ArrowRight className="size-8 transition-transform duration-500 group-hover:translate-x-2" strokeWidth={0.8} aria-hidden />
        </div>
      </Link>
    </>
  );
}
