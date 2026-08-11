import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section, SectionHeading } from "@/components/site/section";
import { PageHero, CtaBand } from "@/components/site/page-hero";
import { ActionLink } from "@/components/site/action";
import { Reveal } from "@/components/site/motion";
import { getCaseStudies, getCaseStudy } from "@/lib/api";

export async function generateStaticParams() {
  try {
    const studies = await getCaseStudies();
    return studies.map((c) => ({ slug: c.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  try {
    const study = await getCaseStudy(slug);
    const t = `${study.client} Case Study — ${study.title}`;
    return {
      title: t.slice(0, 70),
      description: study.summary,
      openGraph: {
        title: t.slice(0, 70),
        description: study.summary,
        type: "article",
        url: `/case-studies/${study.slug}`,
      },
      alternates: { canonical: `/case-studies/${study.slug}` },
    };
  } catch {
    return { title: "Case study not found" };
  }
}

export default async function CaseStudyDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let study;
  try {
    study = await getCaseStudy(slug);
  } catch {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={`${study.client} · ${study.industry}`}
        title={study.title}
        lead={study.summary}
        breadcrumb={[
          { label: "Home", to: "/" },
          { label: "Case Studies", to: "/case-studies" },
        ]}
      >
        <ActionLink href="/contact" size="lg">
          Request a similar plan
        </ActionLink>
      </PageHero>

      {/* Results */}
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {study.results.map((r: string) => (
            <div key={r} className="rounded-3xl border border-border bg-card p-7">
              <p className="font-display text-3xl font-bold text-primary">{r}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Problem + Strategy */}
      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="The problem" title={<>Where they started.</>} lead={study.problem} />
          </div>
          <div>
            <SectionHeading eyebrow="The strategy" title={<>What we committed to.</>} />
            <ul className="mt-8 space-y-3">
              {study.strategy.map((s: string) => (
                <li key={s} className="rounded-2xl border border-border bg-card p-5 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Execution + Timeline */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Execution" title={<>What we actually shipped.</>} />
            <ul className="mt-8 space-y-3">
              {study.execution.map((s: string) => (
                <li key={s} className="rounded-2xl border border-border bg-surface p-5 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="Timeline" title={<>Phase by phase.</>} />
            <div className="mt-8 space-y-3">
              {study.timeline.map((t: string) => (
                <div key={t} className="rounded-2xl border border-border bg-card p-6">
                  <p className="text-sm text-muted-foreground">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Growth chart */}
      {study.growth.length > 0 && (
        <Section tone="ink">
          <SectionHeading
            tone="light"
            eyebrow="Growth curve"
            title={<>Compounding, month over month.</>}
          />
          <Reveal className="mt-12 flex h-64 items-end gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
            {study.growth.map((g: string, i: number) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-3">
                <div
                  className="w-full rounded-t-lg bg-gradient-brand transition-all duration-700"
                  style={{ height: `${((i + 1) / study.growth.length) * 100}%` }}
                />
                <span className="text-xs text-white/50">{g}</span>
              </div>
            ))}
          </Reveal>
        </Section>
      )}

      {/* Outcome + Quote */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <SectionHeading eyebrow="Outcome" title={<>Where they are now.</>} lead={study.outcome} />
          {study.quote && (
            <figure className="rounded-3xl border border-border bg-surface p-9">
              <blockquote className="font-display text-xl font-bold leading-snug">
                &quot;{study.quote}&quot;
              </blockquote>
            </figure>
          )}
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
