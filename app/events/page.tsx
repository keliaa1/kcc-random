import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { EventsExplorer } from "@/components/events/EventsExplorer";
import { Button } from "@/components/ui/Primitives";
import { site } from "@/content/site";
import { getEvents, getMedia } from "@/lib/content";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming events and past highlights at Kigali Convention Centre — from the African Union Summit and CHOGM to EAPCE'27.",
  alternates: { canonical: "/events" },
};

export default async function EventsPage() {
  const events = await getEvents();
  const images = Object.fromEntries(events.filter((e) => e.imageId).map((e) => [e.imageId!, getMedia(e.imageId!)]));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": events
      .filter((e) => e.precision === "day" && !e.venueNote)
      .map((e) => ({
        "@type": "Event",
        name: e.title,
        startDate: e.start,
        endDate: e.end ?? e.start,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        organizer: { "@type": "Organization", name: e.organiserName },
        location: { "@type": "Place", name: site.name, address: { "@type": "PostalAddress", addressLocality: "Kigali", addressCountry: "RW" } },
        description: e.summary,
      })),
  };

  return (
    <>
      <PageHero
        eyebrow="Events at KCC"
        title={
          <>
            Where the world <em className="text-champagne-soft">has gathered.</em>
          </>
        }
        intro="Summits, congresses and exhibitions hosted beneath the dome. Events marked “Hosted at KCC” are organised by third parties — registration is handled by each organiser."
        imageId="auditorium-session"
      />
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-x">
          <EventsExplorer events={events} images={images} buildDate={site.contentReviewed} />
          <p className="mt-12 max-w-2xl border-t border-ink/10 pt-6 text-xs text-stone">
            Listings include only events confirmed in public sources. Dates and venues are set by each organiser; please check the organiser&rsquo;s
            official channels before travelling.
          </p>
        </div>
      </section>
      <section className="bg-cream py-20">
        <div className="container-x flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <h2 className="display-md max-w-xl">
            Planning the next one? <em>Let&rsquo;s talk dates.</em>
          </h2>
          <Button href="/host-an-event#inquiry">Request a proposal</Button>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
