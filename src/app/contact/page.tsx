import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { Section } from "@/components/site/section";
import { PageHero } from "@/components/site/page-hero";
import { ContactForm } from "@/components/site/contact-form";
import { getContactInfo } from "@/lib/api";

export const metadata: Metadata = {
  title: "Contact — Book a Free Growth Audit | Pact Paradox",
  description: "Tell us about your goals and get a free growth audit within two business days. Offices in London and New York.",
  openGraph: { title: "Contact — Book a Free Growth Audit | Pact Paradox", url: "/contact" },
  alternates: { canonical: "/contact" },
};

export default async function Contact() {
  const contact = await getContactInfo().catch(() => ({
    email: "", phone: "", address: "", hours: "", website: "", social: {},
  }));

  const details = [
    { icon: Mail, label: "Email", value: contact.email, href: contact.email ? `mailto:${contact.email}` : undefined },
    { icon: Phone, label: "Phone", value: contact.phone, href: contact.phone ? `tel:${contact.phone.replace(/\s/g, "")}` : undefined },
    { icon: MapPin, label: "Studio", value: contact.address, href: undefined },
    { icon: Clock, label: "Hours", value: contact.hours, href: undefined },
  ].filter((d) => d.value);

  return (
    <>
      <PageHero eyebrow="Contact" title={<>Tell us the number you need to move.</>} lead="Send a short brief and we will return a free audit with three prioritised opportunities." breadcrumb={[{ label: "Home", to: "/" }, { label: "Contact", to: "/contact" }]} />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="font-display text-2xl font-bold">Talk to a strategist</h2>
            <p className="mt-3 text-muted-foreground">No SDRs, no discovery gauntlet. Your first call is with the person who would run the work.</p>
            <div className="mt-9 space-y-3">
              {details.map((d) => (
                <div key={d.label} className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-brand text-primary-foreground"><d.icon className="h-4 w-4" /></span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{d.label}</p>
                    {d.href ? <a href={d.href} className="font-semibold hover:text-primary">{d.value}</a> : <p className="font-semibold">{d.value}</p>}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 overflow-hidden rounded-3xl border border-border">
              <iframe title="Pact Paradox studio location" src="https://www.openstreetmap.org/export/embed.html?bbox=-0.147%2C51.505%2C-0.075%2C51.530&layer=mapnik" className="h-64 w-full border-0" loading="lazy" />
            </div>
          </div>
          <div className="rounded-[2rem] border border-border bg-card p-8 shadow-soft lg:p-10">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
