/**
 * Global site settings. In a CMS this becomes a singleton "Site settings" document.
 */
export const site = {
  name: "Kigali Convention Centre",
  shortName: "KCC",
  tagline: "Where Africa Meets the World",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kcc.example",
  description:
    "Kigali Convention Centre — Rwanda's landmark venue for international summits, congresses, exhibitions and celebrations, crowned by its illuminated dome at the Kimihurura Roundabout.",
  address: {
    lines: ["Kimihurura Roundabout (KG 2 Roundabout)", "Highway KN 5, Kimihurura", "Kigali, Rwanda"],
    postal: "P.O. Box 6629, Kigali", // reported — Cvent listing
    lat: -1.95472,
    lng: 30.09389,
  },
  /**
   * Official telephone numbers and email addresses have NOT been verified from an
   * operator-run source (see docs/RESEARCH.md §4). Fill these in to publish them
   * across the header, footer, contact and visit pages automatically.
   */
  contact: {
    general: { phone: null as string | null, email: null as string | null },
    events: { phone: null as string | null, email: null as string | null },
    sales: { phone: null as string | null, email: null as string | null },
    media: { phone: null as string | null, email: null as string | null },
  },
  partners: {
    hotel: {
      name: "Radisson Blu Hotel & Convention Centre, Kigali",
      url: "https://www.radissonhotels.com/en-us/hotels/radisson-blu-convention-kigali",
    },
    bureau: {
      name: "Rwanda Convention Bureau",
      url: "https://rcb.rw/",
      email: "info@rcb.rw",
    },
  },
  social: [] as { label: string; url: string }[],
  /** Date the factual content was last reviewed against sources (also the SSR "today"). */
  contentReviewed: "2026-11-26",
};

export const navigation = [
  { href: "/about", label: "About KCC", blurb: "The story of a landmark" },
  { href: "/venues", label: "Venues", blurb: "Auditorium, halls & rooms" },
  { href: "/host-an-event", label: "Host an Event", blurb: "Plan with our team" },
  { href: "/events", label: "Events", blurb: "What's on & past highlights" },
  { href: "/hospitality", label: "Hospitality", blurb: "Stay, dine & unwind" },
  { href: "/visit", label: "Visit & Kigali", blurb: "Getting here, the city" },
  { href: "/gallery", label: "Gallery", blurb: "Through the lens" },
  { href: "/news", label: "News & Media", blurb: "Press & resources" },
  { href: "/contact", label: "Contact", blurb: "Speak with us" },
] as const;

export const primaryNav = navigation.filter((n) =>
  ["/about", "/venues", "/host-an-event", "/events", "/visit"].includes(n.href),
);
