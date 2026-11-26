import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { MapEmbed, directionsUrl } from "@/components/sections/Location";
import { TextLink } from "@/components/ui/Primitives";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Kigali Convention Centre — general inquiries, event bookings, sales and partnerships, and media.",
  alternates: { canonical: "/contact" },
};

const desks = [
  { key: "general", title: "General inquiries", text: "Questions about KCC, visiting and services." },
  { key: "events", title: "Event booking inquiries", text: "Availability, proposals and venue hire.", link: { href: "/host-an-event#inquiry", label: "Use the event inquiry form" } },
  { key: "sales", title: "Sales & partnerships", text: "Sponsorship, long-term partnerships and corporate accounts." },
  { key: "media", title: "Media inquiries", text: "Press, filming, interviews and image requests." },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&rsquo;s <em className="text-champagne-soft">talk.</em>
          </>
        }
        intro="Choose the team you'd like to reach and send us a message. For event proposals, the dedicated inquiry form gives our planners everything they need."
        variant="night"
      />

      <section className="bg-ivory py-24 md:py-32">
        <div className="container-x grid gap-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="display-md">
              Send <em>a message.</em>
            </h2>
            <div className="mt-12">
              <ContactForm />
            </div>
          </div>

          <aside className="space-y-12 lg:col-span-4 lg:col-start-9" aria-label="Contact information">
            <div>
              <p className="eyebrow text-clay">Visit</p>
              <address className="mt-4 not-italic text-lg leading-relaxed">
                {site.address.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <TextLink href={directionsUrl()} external className="mt-4">
                Directions
              </TextLink>
            </div>

            <div className="divide-y divide-ink/10 border-y border-ink/10">
              {desks.map((d) => {
                const c = site.contact[d.key];
                return (
                  <div key={d.key} className="py-6">
                    <h3 className="font-display text-2xl">{d.title}</h3>
                    <p className="mt-1 text-sm text-stone">{d.text}</p>
                    {c.email && (
                      <a href={`mailto:${c.email}`} className="link-line mt-2 block text-sm">
                        {c.email}
                      </a>
                    )}
                    {c.phone && (
                      <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="link-line mt-1 block text-sm">
                        {c.phone}
                      </a>
                    )}
                    {"link" in d && (
                      <TextLink href={d.link.href} className="mt-3">
                        {d.link.label}
                      </TextLink>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="bg-cream p-6">
              <p className="eyebrow text-clay">Staying at the hotel?</p>
              <p className="mt-3 text-sm text-stone">Room reservations and guest services are handled directly by the hotel.</p>
              <TextLink href={site.partners.hotel.url} external className="mt-4">
                Radisson Blu Kigali
              </TextLink>
            </div>
          </aside>
        </div>
      </section>

      <MapEmbed className="h-[60svh] min-h-[360px]" />
    </>
  );
}
