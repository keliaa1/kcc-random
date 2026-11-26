"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { navigation, primaryNav, site } from "@/content/site";
import { DomeMark, DomeRings, ImigongoBand } from "@/components/ui/Decor";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const reduce = useReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > lastY.current + 4);
      if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu when the route changes.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && menuRef.current) {
        const els = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a,button"));
        const [f, l] = [els[0], els[els.length - 1]];
        if (e.shiftKey && document.activeElement === f) {
          e.preventDefault();
          l.focus();
        } else if (!e.shiftKey && document.activeElement === l) {
          e.preventDefault();
          f.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 print:hidden transition-all duration-700 ease-[var(--ease-soft)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${solid ? "bg-ivory/95 text-ink shadow-[0_1px_0_rgba(13,18,28,0.08)] backdrop-blur-sm" : "bg-transparent text-ivory"}`}
      >
        <div className={`container-x flex items-center justify-between transition-[height] duration-500 ${solid ? "h-16" : "h-20 md:h-24"}`}>
          <Link href="/" className="group relative z-[60] flex items-center gap-3" aria-label={`${site.name} — home`}>
            <DomeMark className="size-8 transition-transform duration-700 group-hover:-translate-y-0.5" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.35rem] tracking-wide">Kigali</span>
              <span className="eyebrow mt-1 !text-[0.55rem] !tracking-[0.34em] opacity-80">Convention Centre</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 xl:flex">
            {primaryNav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`eyebrow link-line pb-1 !tracking-[0.2em] ${pathname.startsWith(n.href) ? "bg-[length:100%_1px]" : ""}`}
                aria-current={pathname.startsWith(n.href) ? "page" : undefined}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="relative z-[60] flex items-center gap-5">
            <Link
              href="/host-an-event#inquiry"
              className={`eyebrow hidden border px-5 py-3 !tracking-[0.2em] transition-colors duration-500 sm:inline-block ${
                open ? "border-ivory/40 text-ivory hover:bg-ivory hover:text-ink" : solid ? "border-ink hover:bg-ink hover:text-ivory" : "border-ivory/50 hover:bg-ivory hover:text-ink"
              }`}
            >
              Plan an event
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              className={`group flex items-center gap-3 ${open ? "text-ivory" : ""}`}
            >
              <span className="eyebrow hidden !tracking-[0.2em] md:inline">{open ? "Close" : "Menu"}</span>
              <span className="relative block h-3 w-8" aria-hidden>
                <span className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px bg-current transition-all duration-500 ${open ? "top-1.5 w-full -rotate-45" : "top-3 w-5 group-hover:w-full"}`} />
              </span>
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 overflow-y-auto bg-ink text-ivory"
            initial={reduce ? { opacity: 0 } : { clipPath: "circle(0% at 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "circle(150% at 100% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <DomeRings className="pointer-events-none absolute -bottom-24 -right-24 hidden w-[52vw] max-w-[860px] text-champagne/30 lg:block" rings={12} />
            <div className="container-x relative grid min-h-full grid-cols-1 gap-12 pb-12 pt-28 lg:grid-cols-12 lg:pt-36">
              <nav aria-label="Site" className="lg:col-span-7">
                <ol className="space-y-1">
                  {navigation.map((n, i) => (
                    <motion.li
                      key={n.href}
                      initial={reduce ? false : { opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + i * 0.05, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link href={n.href} className="group flex items-baseline gap-5 py-1.5" aria-current={pathname === n.href ? "page" : undefined}>
                        <span className="eyebrow w-6 text-champagne/80">{String(i + 1).padStart(2, "0")}</span>
                        <span className="font-display text-[clamp(2rem,4.6vw,3.9rem)] font-light leading-[1.05] transition-all duration-500 group-hover:translate-x-2 group-hover:italic group-hover:text-champagne-soft">
                          {n.label}
                        </span>
                        <span className="hidden text-sm text-ivory/40 transition-opacity duration-500 group-hover:text-ivory/70 md:inline">{n.blurb}</span>
                      </Link>
                    </motion.li>
                  ))}
                </ol>
              </nav>
              <motion.aside
                className="flex flex-col justify-end gap-10 lg:col-span-4 lg:col-start-9"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 1 }}
              >
                <ImigongoBand className="text-champagne/50" height={14} />
                <div>
                  <p className="eyebrow text-champagne">Find us</p>
                  <address className="mt-4 not-italic leading-relaxed text-ivory/80">
                    {site.address.lines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </div>
                <div>
                  <p className="eyebrow text-champagne">Planning an event?</p>
                  <p className="mt-4 font-display text-2xl leading-snug">Tell us about your gathering and our events team will prepare a proposal.</p>
                  <Link href="/host-an-event#inquiry" className="eyebrow link-line mt-5 inline-block pb-1 text-champagne-soft">
                    Start an inquiry
                  </Link>
                </div>
              </motion.aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
