import { site } from "@/content/site";
import { TextLink } from "@/components/ui/Primitives";

export function MapEmbed({ className = "" }: { className?: string }) {
  const { lat, lng } = site.address;
  const d = 0.012;
  const bbox = `${lng - d * 1.6},${lat - d},${lng + d * 1.6},${lat + d}`;
  return (
    <div className={`relative overflow-hidden bg-cream ${className}`}>
      <iframe
        title="Map showing Kigali Convention Centre at the Kimihurura Roundabout"
        src={`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`}
        className="absolute inset-0 h-full w-full grayscale-[0.85] sepia-[0.15] contrast-[0.95]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a
        href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3 left-3 bg-ivory/95 px-3 py-2 text-[11px] tracking-wide text-ink hover:bg-ivory"
      >
        Open larger map ↗
      </a>
    </div>
  );
}

export function directionsUrl() {
  const { lat, lng } = site.address;
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

export function LocationSection() {
  return (
    <section className="bg-ivory py-28 md:py-36" aria-labelledby="loc-title">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-clay">Location</p>
          <h2 id="loc-title" className="display-lg mt-5">
            At the heart <em>of Kigali.</em>
          </h2>
          <address className="lede mt-10 not-italic text-stone">
            {site.address.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <dl className="mt-10 divide-y divide-ink/10 border-y border-ink/10 text-sm">
            <div className="flex justify-between gap-6 py-4">
              <dt className="text-stone">Kigali International Airport</dt>
              <dd>≈ 5–6 km</dd>
            </div>
            <div className="flex justify-between gap-6 py-4">
              <dt className="text-stone">Hotel on site</dt>
              <dd>Radisson Blu · 292 rooms</dd>
            </div>
            <div className="flex justify-between gap-6 py-4">
              <dt className="text-stone">Parking</dt>
              <dd>On-site, within the compound</dd>
            </div>
          </dl>
          <div className="mt-10 flex flex-wrap gap-8">
            <TextLink href={directionsUrl()} external>
              Get directions
            </TextLink>
            <TextLink href="/visit">Plan your visit</TextLink>
            <TextLink href="/contact">Contact us</TextLink>
          </div>
        </div>
        <MapEmbed className="aspect-[4/3] lg:col-span-8 lg:aspect-auto lg:min-h-[34rem]" />
      </div>
    </section>
  );
}
