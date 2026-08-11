import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Reveal } from "@/components/site/motion";
import { Section, SectionHeading } from "@/components/site/section";
import { PageHero, CtaBand } from "@/components/site/page-hero";
import { ActionLink } from "@/components/site/action";
import { getPricingPlans, getFaqs } from "@/lib/api";
import type { PricingPlan, Faq } from "@/lib/api";

export const metadata: Metadata = {
  title: "Pricing — Transparent Retainers | Pact Paradox",
  description:
    "Clear monthly retainers for growth, scale and enterprise programmes. No setup fees, no long lock-ins, forecast included.",
  openGraph: { title: "Pricing — Transparent Retainers | Pact Paradox", url: "/pricing" },
  alternates: { canonical: "/pricing" },
};

export default async function Pricing() {
  const [plans, faqs] = await Promise.all([getPricingPlans(), getFaqs()]);

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={<>Priced like a partner, not a mystery invoice.</>}
        lead="Three retainers, published scope, and a forecast before you sign anything."
        breadcrumb={[
          { label: "Home", to: "/" },
          { label: "Pricing", to: "/pricing" },
        ]}
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((p: PricingPlan, i: number) => (
            <Reveal key={p.name} delay={i * 80}>
              <div
                className={`relative flex h-full flex-col rounded-[2rem] border p-9 ${
                  p.featured
                    ? "border-primary/40 bg-gradient-ink text-white shadow-lift"
                    : "border-border bg-card"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-9 rounded-full bg-gradient-brand px-4 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-primary-foreground">
                    Most popular
                  </span>
                )}
                <h2 className="font-display text-xl font-bold">{p.name}</h2>
                <p className={`mt-2 text-sm ${p.featured ? "text-white/60" : "text-muted-foreground"}`}>
                  {p.tagline}
                </p>
                <p className="mt-7 font-display text-4xl font-bold">
                  ${p.price}
                  <span className={`text-sm font-medium ${p.featured ? "text-white/50" : "text-muted-foreground"}`}>
                    /month
                  </span>
                </p>
                <ul className="mt-8 flex-1 space-y-3">
                  {p.features.map((f: string) => (
                    <li
                      key={f}
                      className={`flex gap-3 text-sm ${p.featured ? "text-white/75" : "text-muted-foreground"}`}
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <ActionLink
                  href="/contact"
                  variant={p.featured ? "primary" : "outline"}
                  className="mt-9 w-full"
                >
                  {p.cta}
                </ActionLink>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {faqs.length > 0 && (
        <Section tone="surface">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading eyebrow="FAQ" title={<>Pricing questions.</>} />
            <div className="space-y-3">
              {faqs.slice(0, 6).map((f: Faq) => (
                <details key={f.q} className="group rounded-2xl border border-border bg-card p-6">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-display font-bold marker:content-none">
                    {f.q}
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-primary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-sm text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Section>
      )}

      <CtaBand />
    </>
  );
}
