"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { ActionLink } from "./action";
import type { ServiceSummary, ContactInfo } from "@/lib/api";

const nav = [
  { label: "About", to: "/about" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Pricing", to: "/pricing" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export function Navbar({ services, contactInfo }: { services: ServiceSummary[]; contactInfo: ContactInfo }) {
  const [scrolled, setScrolled] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMega(false);
    setMobile(false);
  }, [pathname]);

  const light = !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "glass shadow-soft" : "border-b border-white/10 bg-transparent",
      )}
    >
      <div className="container-x">
        <div className="grid h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
          <div className="flex min-w-0 items-center gap-10">
            <Logo tone={light ? "light" : "dark"} />
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              <div onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)} className="relative">
                <Link
                  href="/services"
                  className={cn(
                    "flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                    light ? "text-white/80 hover:bg-white/10 hover:text-white" : "text-foreground/80 hover:bg-surface hover:text-foreground",
                  )}
                >
                  Services
                  <ChevronDown className={cn("h-4 w-4 transition-transform", mega && "rotate-180")} />
                </Link>
              </div>
              {nav.map((item) => (
                <Link
                  key={item.to}
                  href={item.to}
                  className={cn(
                    "whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                    light ? "text-white/80 hover:bg-white/10 hover:text-white" : "text-foreground/80 hover:bg-surface hover:text-foreground",
                    pathname === item.to && "text-primary",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={contactInfo.phone ? `tel:${contactInfo.phone.replace(/\s/g, "")}` : "#"}
              className={cn(
                "hidden items-center gap-2 text-sm font-semibold transition-colors hover:text-primary xl:flex",
                light ? "text-white/70" : "text-muted-foreground",
              )}
            >
              <Phone className="h-4 w-4" /> {contactInfo.phone}
            </a>
            <ActionLink href="/contact" size="sm" className="hidden sm:inline-flex">
              Book free consultation
            </ActionLink>
            <button
              type="button"
              onClick={() => setMobile((v) => !v)}
              aria-label={mobile ? "Close menu" : "Open menu"}
              aria-expanded={mobile}
              className={cn(
                "grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-colors lg:hidden",
                light ? "border-white/25 bg-white/10 text-white" : "border-border bg-background/70",
              )}
            >
              {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mega menu */}
      <div
        onMouseEnter={() => setMega(true)}
        onMouseLeave={() => setMega(false)}
        className={cn(
          "absolute inset-x-0 top-full hidden origin-top overflow-hidden border-b border-border bg-background/95 backdrop-blur-xl transition-all duration-300 lg:block",
          mega ? "visible opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <div className="container-x grid grid-cols-[repeat(4,minmax(0,1fr))_18rem] gap-8 py-10">
          {Array.from(new Set(services.map((s) => s.category))).map((category) => (
            <div key={category}>
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-primary">{category}</p>
              <ul className="mt-4 space-y-1.5">
                {services.filter((s) => s.category === category).map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="block rounded-lg px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="rounded-2xl bg-gradient-ink p-6 text-white">
            <p className="font-display text-lg font-bold leading-snug">Not sure where the growth is hiding?</p>
            <p className="mt-2 text-sm text-white/60">Get a free 30-minute audit of your search, paid and conversion performance.</p>
            <ActionLink href="/contact" size="sm" className="mt-5 w-full">Get free audit</ActionLink>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobile ? (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-border bg-background lg:hidden">
          <div className="container-x space-y-6 py-6">
            <div>
              <Link href="/services" className="font-display text-lg font-bold">Services</Link>
              <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
                {services.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="text-sm text-muted-foreground">
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 border-t border-border pt-5">
              {nav.concat([{ label: "FAQ", to: "/faq" }, { label: "Testimonials", to: "/testimonials" }]).map((item) => (
                <Link key={item.to} href={item.to} className="font-display text-base font-semibold">{item.label}</Link>
              ))}
            </div>
            <ActionLink href="/contact" className="w-full">Book free consultation</ActionLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
