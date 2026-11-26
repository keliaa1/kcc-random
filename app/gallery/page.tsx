import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { GalleryExplorer } from "@/components/gallery/GalleryExplorer";
import { TextLink } from "@/components/ui/Primitives";
import { galleryCategories } from "@/content/media";
import { getMediaByCategory } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Kigali Convention Centre through the lens — architecture, the illuminated dome, conferences, hospitality and the city of Kigali.",
  alternates: { canonical: "/gallery" },
};

const order = ["dome-night", "aerial", "dome-day", "auditorium-mop28", "fountain-night", "hotel-weave", "performance", "dome-dusk", "kigali-skyline"];

export default function GalleryPage() {
  const all = getMediaByCategory();
  // Curated sequence first, then the rest of the register.
  const items = [...order.map((id) => all.find((m) => m.id === id)!).filter(Boolean), ...all.filter((m) => !order.includes(m.id) && m.id !== "parking")];

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Through <em className="text-champagne-soft">the lens.</em>
          </>
        }
        intro="Authentic photographs of KCC and Kigali — every image credited to its photographer and shared under an open licence."
        variant="night"
      />
      <section className="bg-ivory pb-28 pt-10 md:pb-36">
        <div className="container-x">
          <GalleryExplorer items={items} categories={galleryCategories} />
          <div className="mt-16 flex flex-col justify-between gap-6 border-t border-ink/10 pt-8 text-sm text-stone md:flex-row">
            <p className="max-w-xl">
              Have professional photography of KCC you&rsquo;d like to share, or need high-resolution images for publication? Contact our media team.
            </p>
            <div className="flex gap-8">
              <TextLink href="/credits">Photography credits</TextLink>
              <TextLink href="/contact">Media inquiries</TextLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
