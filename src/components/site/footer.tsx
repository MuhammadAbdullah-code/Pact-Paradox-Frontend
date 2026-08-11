"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";
import { ActionButton } from "./action";
import { toast } from "sonner";
import type { ServiceSummary, ContactInfo } from "@/lib/api";

function FooterNewsletterForm() {
  const [submitting, setSubmitting] = useState(false);

  return (
    <form
      className="mt-5 flex flex-col gap-3"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const email = (new FormData(form).get("email") as string).trim();
        if (!email) return;
        setSubmitting(true);
        try {
          const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/newsletter`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email }),
            },
          );
          const json = await res.json();
          if (res.ok) {
            toast.success(json.message ?? "You're subscribed — welcome aboard.");
            form.reset();
          } else if (res.status === 422) {
            const firstError = json.detail?.[0];
            toast.error(
              firstError
                ? firstError.msg.replace(/^Value error,\s*/i, "")
                : "Enter a valid email address.",
            );
          } else {
            toast.error(json.message ?? "Something went wrong. Please try again.");
          }
        } catch {
          toast.error("Unable to reach the server. Please try again later.");
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <input
        type="email"
        name="email"
        required
        aria-label="Email address"
        placeholder="you@company.com"
        className="h-12 w-full rounded-full border border-white/15 bg-white/5 px-5 text-sm text-white placeholder:text-white/40 focus:border-primary focus:outline-none"
      />
      <ActionButton type="submit" size="sm" disabled={submitting}>
        {submitting ? "Subscribing…" : "Subscribe"} <ArrowUpRight className="h-4 w-4" />
      </ActionButton>
    </form>
  );
}

const quickLinks = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
];

const resources = [
  { label: "Blog", to: "/blog" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "FAQ", to: "/faq" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Cookie Policy", to: "/cookies" },
];

export function Footer({ services, contactInfo }: { services: ServiceSummary[]; contactInfo: ContactInfo }) {
  const socials = Object.entries(contactInfo.social ?? {});
  return (
    <footer className="bg-gradient-ink text-white">
      <div className="container-x py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              Pact Paradox is a growth agency for brands that expect the numbers to move. Strategy, media, creative and
              build — under one accountable roof since 2014.
            </p>
            <div className="mt-6 space-y-3 text-sm text-white/70">
              {contactInfo.phone && (
                <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-primary">
                  <Phone className="h-4 w-4 text-primary" /> {contactInfo.phone}
                </a>
              )}
              {contactInfo.email && (
                <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-3 hover:text-primary">
                  <Mail className="h-4 w-4 text-primary" /> {contactInfo.email}
                </a>
              )}
              {contactInfo.address && (
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {contactInfo.address}
                </p>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Company</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link href={l.to} className="text-white/70 transition-colors hover:text-primary">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.slice(0, 8).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-white/70 transition-colors hover:text-primary">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Newsletter</h3>
            <p className="mt-5 text-sm text-white/60">One email a month: the tests we ran, what worked and what did not.</p>
            <FooterNewsletterForm />
            <ul className="mt-6 space-y-2 text-sm">
              <li className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Resources</li>
              {resources.map((r) => (
                <li key={r.to}>
                  <Link href={r.to} className="text-white/70 transition-colors hover:text-primary">{r.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/40">© {new Date().getFullYear()} Pact Paradox Ltd. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            {socials.map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50 transition-colors hover:text-primary"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
