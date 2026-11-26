import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/content/site";

// Self-hosted variable fonts (latin subset, SIL Open Font License) — no runtime dependency on Google Fonts.
const display = localFont({
  variable: "--font-cormorant",
  display: "swap",
  src: [
    { path: "./fonts/CormorantGaramond-normal.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/CormorantGaramond-italic.woff2", weight: "300 700", style: "italic" },
  ],
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const sans = localFont({
  variable: "--font-jost",
  display: "swap",
  src: [{ path: "./fonts/Jost.woff2", weight: "300 500", style: "normal" }],
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: ["Kigali Convention Centre", "KCC", "Rwanda", "convention centre", "conference venue Africa", "MICE Rwanda", "Kigali events"],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    images: [{ url: "/assets/dome-dusk.jpg", width: 1920, height: 1259, alt: "Kigali Convention Centre's dome illuminated at dusk" }],
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0d121c",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["EventVenue", "Place"],
  name: site.name,
  alternateName: "KCC",
  url: site.url,
  description: site.description,
  image: `${site.url}/assets/dome-dusk.jpg`,
  maximumAttendeeCapacity: 5000,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kimihurura Roundabout (KG 2 Roundabout), KN 5",
    addressLocality: "Kigali",
    addressCountry: "RW",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.address.lat, longitude: site.address.lng },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${display.variable} ${sans.variable}`}>
      <body suppressHydrationWarning>
        <a href="#main" className="sr-only z-[100] bg-ink px-4 py-3 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
