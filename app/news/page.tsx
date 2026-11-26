import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText, ImageIcon, Printer } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Photo, TextLink } from "@/components/ui/Primitives";
import { formatArticleDate, formatEventDate } from "@/lib/format";
import { getArticles, getEvents } from "@/lib/content";

export const metadata: Metadata = {
  title: "News & Media",
  description: "News, media coverage, event highlights and press resources from Kigali Convention Centre.",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const [articles, events] = await Promise.all([getArticles(), getEvents()]);
  const highlights = events.filter((e) => e.imageId && e.start < "2026").slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="News & media"
        title={
          <>
            Stories <em className="text-champagne-soft">from the dome.</em>
          </>
        }
        intro="Coverage of the events and announcements shaping Kigali as a meetings destination, plus resources for journalists and partners."
        variant="night"
      />

      {/* Coverage */}
      <section className="bg-ivory py-24 md:py-32" aria-labelledby="press-title">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-clay">Media coverage</p>
            <h2 id="press-title" className="display-md mt-5">
              In <em>the press.</em>
            </h2>
            <p className="mt-6 text-stone">Independent reporting on events coming to Kigali and KCC. Links open the publisher&rsquo;s website.</p>
          </div>
          <ol className="lg:col-span-8">
            {articles.map((a, i) => (
              <Reveal as="li" key={a.slug} delay={i * 0.04}>
                <a href={a.url} target="_blank" rel="noopener noreferrer" className="group grid gap-3 border-t border-ink/10 py-8 md:grid-cols-[11rem_1fr_auto] md:gap-8">
                  <div className="text-sm text-stone">
                    <p className="eyebrow text-clay">{a.publisher}</p>
                    {a.date && <p className="mt-2">{formatArticleDate(a.date)}</p>}
                  </div>
                  <div>
                    <h3 className="display-sm transition-all duration-500 group-hover:italic">{a.title}</h3>
                    <p className="mt-2 text-stone">{a.excerpt}</p>
                  </div>
                  <ArrowUpRight className="hidden size-6 text-clay transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 md:block" strokeWidth={1} aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-cream py-24 md:py-32" aria-labelledby="hl-title">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="hl-title" className="display-lg">
              Event <em>highlights.</em>
            </h2>
            <TextLink href="/events">All events</TextLink>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {highlights.map((e, i) => (
              <Reveal key={e.slug} delay={i * 0.08} className={i === 1 ? "md:mt-16" : ""}>
                <Photo id={e.imageId!} sizes="(min-width:768px) 33vw, 100vw" className="aspect-[4/5]" />
                <p className="eyebrow mt-5 text-clay">{formatEventDate(e)}</p>
                <h3 className="display-sm mt-2">{e.title}</h3>
                <p className="mt-2 text-sm text-stone">{e.summary}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="bg-ivory py-24 md:py-28" aria-labelledby="ann-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-clay">Press releases & announcements</p>
            <h2 id="ann-title" className="display-md mt-5">
              From <em>KCC.</em>
            </h2>
          </div>
          <div className="border-l border-champagne pl-8 lg:col-span-7 lg:col-start-6">
            <p className="text-lg text-stone">
              Official press releases and announcements from the KCC communications team will be published here. For statements, interviews or
              filming requests, please contact our media team.
            </p>
            <TextLink href="/contact" className="mt-6">
              Media inquiries
            </TextLink>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section id="resources" className="scroll-mt-20 bg-ink py-24 text-ivory md:py-32" aria-labelledby="res-title">
        <div className="container-x">
          <p className="eyebrow text-champagne">Publications & resources</p>
          <h2 id="res-title" className="display-lg mt-5">
            For journalists <em className="text-champagne-soft">&amp; planners.</em>
          </h2>
          <div className="mt-14 grid gap-px bg-ivory/10 md:grid-cols-3">
            <Link href="/news/fact-sheet" className="group bg-ink p-8 transition-colors hover:bg-dusk md:p-10">
              <Printer className="size-6 text-champagne" strokeWidth={1} aria-hidden />
              <h3 className="mt-8 font-display text-3xl">KCC fact sheet</h3>
              <p className="mt-3 text-sm text-ivory/65">Key facts, figures and sources on one printable page — save as PDF from your browser.</p>
              <span className="eyebrow link-line mt-8 inline-block pb-1 text-champagne-soft">Open fact sheet</span>
            </Link>
            <Link href="/credits" className="group bg-ink p-8 transition-colors hover:bg-dusk md:p-10">
              <ImageIcon className="size-6 text-champagne" strokeWidth={1} aria-hidden />
              <h3 className="mt-8 font-display text-3xl">Image library</h3>
              <p className="mt-3 text-sm text-ivory/65">Openly licensed photographs of KCC with photographer credits and licence terms.</p>
              <span className="eyebrow link-line mt-8 inline-block pb-1 text-champagne-soft">View credits</span>
            </Link>
            <Link href="/contact" className="group bg-ink p-8 transition-colors hover:bg-dusk md:p-10">
              <FileText className="size-6 text-champagne" strokeWidth={1} aria-hidden />
              <h3 className="mt-8 font-display text-3xl">Media kit</h3>
              <p className="mt-3 text-sm text-ivory/65">Logos, brand guidelines and high-resolution official photography are provided on request.</p>
              <span className="eyebrow link-line mt-8 inline-block pb-1 text-champagne-soft">Request media kit</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
