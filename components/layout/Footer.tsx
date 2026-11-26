import Link from "next/link";
import { navigation, site } from "@/content/site";
import { DomeMark, DomeRings, ImigongoBand } from "@/components/ui/Decor";

export function Footer() {
  const contacts = Object.entries(site.contact).filter(([, c]) => c.phone || c.email);
  return (
    <footer className="relative overflow-hidden bg-ink text-ivory print:hidden">
      <ImigongoBand className="text-champagne/40" height={16} />
      <DomeRings className="pointer-events-none absolute -right-40 bottom-0 w-[720px] text-ivory/[0.06]" rings={14} />

      <div className="container-x relative pb-10 pt-20 md:pt-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="flex items-center gap-4" aria-label={`${site.name} — home`}>
              <DomeMark className="size-12 text-champagne" />
              <span className="font-display text-3xl font-light leading-none">
                Kigali
                <br />
                Convention Centre
              </span>
            </Link>
            <p className="mt-8 max-w-md font-display text-2xl font-light leading-snug text-ivory/80">
              An icon of Rwanda. <em className="text-champagne-soft">A destination for the world.</em>
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3 lg:col-span-4">
            <p className="eyebrow col-span-full mb-3 text-champagne">Explore</p>
            {navigation.map((n) => (
              <Link key={n.href} href={n.href} className="link-line w-fit text-sm text-ivory/75 hover:text-ivory">
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="space-y-8 lg:col-span-3">
            <div>
              <p className="eyebrow mb-4 text-champagne">Address</p>
              <address className="not-italic text-sm leading-relaxed text-ivory/75">
                {site.address.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
            <div>
              <p className="eyebrow mb-4 text-champagne">Contact</p>
              {contacts.length ? (
                <ul className="space-y-1 text-sm text-ivory/75">
                  {contacts.map(([k, c]) => (
                    <li key={k}>
                      {c.email && <a className="link-line" href={`mailto:${c.email}`}>{c.email}</a>}
                      {c.phone && <a className="link-line block" href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a>}
                    </li>
                  ))}
                </ul>
              ) : (
                <Link href="/contact" className="link-line text-sm text-ivory/75 hover:text-ivory">
                  Send us a message
                </Link>
              )}
            </div>
            <div>
              <p className="eyebrow mb-4 text-champagne">Stay</p>
              <a href={site.partners.hotel.url} target="_blank" rel="noopener noreferrer" className="link-line text-sm text-ivory/75 hover:text-ivory">
                {site.partners.hotel.name}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>© {site.name}. Murakaza neza — welcome.</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/credits" className="link-line hover:text-ivory">
              Photography credits
            </Link>
            <Link href="/news#resources" className="link-line hover:text-ivory">
              Media resources
            </Link>
            <Link href="/sitemap.xml" className="link-line hover:text-ivory" prefetch={false}>
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
