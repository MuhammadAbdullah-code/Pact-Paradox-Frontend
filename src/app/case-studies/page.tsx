import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/motion";
import { Section } from "@/components/site/section";
import { PageHero, CtaBand } from "@/components/site/page-hero";
import { ActionLink } from "@/components/site/action";
import { getCaseStudies } from "@/lib/api";
import type { CaseStudySummary } from "@/lib/api";

export const metadata: Metadata = {
  title: "Case Studies — Documented Growth Results | Pact Paradox",
  description:
    "Full case studies with problem, strategy, execution, timeline and ROI from Pact Paradox client programmes.",
  openGraph: {
    title: "Case Studies — Documented Growth Results | Pact Paradox",
    url: "/case-studies",
  },
  alternates: { canonical: "/case-studies" },
};

export default async function CaseStudies() {
  const caseStudies = await getCaseStudies();

  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title={<>The whole story, not the highlight reel.</>}
        lead="Problem, strategy, execution, timeline and outcome — including what took longer than planned."
        breadcrumb={[
          { label: "Home", to: "/" },
          { label: "Case Studies", to: "/case-studies" },
        ]}
      >
        <ActionLink href="/contact" size="lg">
          Get similar results
        </ActionLink>
      </PageHero>

      <Section>
        <div className="space-y-6">
          {caseStudies.map((c: CaseStudySummary, i: number) => (
            <Reveal key={c.slug} delay={i * 70}>
              <Link
                href={`/case-studies/${c.slug}`}
                className="group grid gap-8 rounded-[2rem] border border-border bg-card p-8 transition-all duration-500 hover:border-primary/40 hover:shadow-lift lg:grid-cols-[1.3fr_1fr] lg:p-10"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    {c.client} · {c.industry}
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-bold leading-tight lg:text-3xl">
                    {c.title}
                  </h2>
                  <p className="mt-4 text-muted-foreground">{c.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Read case study{" "}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-6 self-center">
                  {c.results.map((r: string) => (
                    <div key={r}>
                      <p className="font-display text-2xl font-bold text-primary">{r}</p>
                    </div>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
