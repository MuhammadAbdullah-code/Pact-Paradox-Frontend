import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/motion";
import { Section, SectionHeading } from "@/components/site/section";
import { PageHero, CtaBand } from "@/components/site/page-hero";
import { ActionLink } from "@/components/site/action";
import { getServices, getHomepageData } from "@/lib/api";
import type { ServiceSummary } from "@/lib/api";

export const metadata: Metadata = {
  title: "Services — SEO, Paid Media, Brand & Web | Pact Paradox",
  description: "21 specialist services across search, paid media, creative, web development and growth operations. One accountable team, one forecast.",
  openGraph: { title: "Services — SEO, Paid Media, Brand & Web | Pact Paradox", url: "/services" },
  alternates: { canonical: "/services" },
};

export default async function Services() {
  const [services, hp] = await Promise.all([
    getServices(),
    getHomepageData().catch(() => ({ process: [] as string[], awards: [], certifications: [], clients: [], industries: [], stats: [], contact_info: { email: "", phone: "", address: "", hours: "", website: "", social: {} } })),
  ]);

  const categories = Array.from(new Set(services.map((s) => s.category)));

  return (
    <>
      <PageHero
        eyebrow="Services"
        title={<>Everything needed to grow, nothing you do not.</>}
        lead="Twenty-one specialist services, delivered by in-house teams and planned against a single revenue model."
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }]}
      >
        <ActionLink href="/contact" size="lg">Get free audit</ActionLink>
        <ActionLink href="/pricing" size="lg" variant="ghostLight">View pricing</ActionLink>
      </PageHero>

      {categories.map((category, gi) => {
        const group = services.filter((s) => s.category === category);
        return (
          <Section key={category} tone={gi % 2 === 1 ? "surface" : "default"}>
            <SectionHeading eyebrow={category} title={<>{category} services</>} />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.map((s: ServiceSummary, i: number) => (
                <Reveal key={s.slug} delay={i * 60}>
                  <Link href={`/services/${s.slug}`} className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-8 hover-lift">
                    <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-brand transition-transform duration-500 group-hover:scale-x-100" />
                    <h3 className="font-display text-xl font-bold">{s.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{s.tagline}</p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      Explore service <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Section>
        );
      })}

      {hp.process.length > 0 && (
        <Section>
          <SectionHeading eyebrow="How we work" title={<>Same process, every engagement.</>} align="center" />
          <div className="mt-14 grid gap-6 lg:grid-cols-4">
            {hp.process.map((p, i) => (
              <Reveal key={p} delay={i * 70} className="rounded-2xl border border-border bg-surface p-7">
                <span className="font-display text-sm font-bold text-primary">{i + 1}</span>
                <p className="mt-3 text-sm text-muted-foreground">{p}</p>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <CtaBand />
    </>
  );
}
