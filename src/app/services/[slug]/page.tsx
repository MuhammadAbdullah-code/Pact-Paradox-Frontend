import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/motion";
import { Section, SectionHeading } from "@/components/site/section";
import { PageHero, CtaBand } from "@/components/site/page-hero";
import { ActionLink } from "@/components/site/action";
import { getServices, getService, getCaseStudies, getFaqs, getHomepageData } from "@/lib/api";
import type { Faq } from "@/lib/api";

export async function generateStaticParams() {
  try {
    const services = await getServices();
    return services.map((s) => ({ slug: s.slug }));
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
    const service = await getService(slug);
    return {
      title: `${service.title} Services | Pact Paradox`,
      description: service.tagline,
      openGraph: {
        title: `${service.title} Services | Pact Paradox`,
        description: service.tagline,
        url: `/services/${service.slug}`,
      },
      alternates: { canonical: `/services/${service.slug}` },
    };
  } catch {
    return { title: "Service not found" };
  }
}

export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let service;
  try {
    service = await getService(slug);
  } catch {
    notFound();
  }

  const serviceFaq = service.faq ?? [];

  // Fetch all in parallel alongside the service detail
  const [allServices, caseStudies, apiFaqs, hp] = await Promise.all([
    getServices().catch(() => []),
    getCaseStudies().catch(() => []),
    getFaqs().catch(() => []),
    getHomepageData().catch(() => ({ process: [] as string[], awards: [], certifications: [], clients: [], industries: [], stats: [], contact_info: { email: "", phone: "", address: "", hours: "", website: "", social: {} } })),
  ]);

  const related = allServices
    .filter((s) => s.category === service.category && s.slug !== service.slug)
    .slice(0, 3);

  const studyIndex =
    allServices.findIndex((s) => s.slug === slug) % (caseStudies.length || 1);
  const study = caseStudies[studyIndex >= 0 ? studyIndex : 0];

  return (
    <>
      <PageHero
        eyebrow={service.category}
        title={service.title}
        lead={service.tagline}
        breadcrumb={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
        ]}
      >
        <ActionLink href="/contact" size="lg">
          Request proposal
        </ActionLink>
        <ActionLink href="/pricing" size="lg" variant="ghostLight">
          See pricing
        </ActionLink>
      </PageHero>

      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="Overview"
              title={<>What this actually involves.</>}
              lead={service.description}
            />
            {service.features.length > 0 && (
              <>
                <h3 className="mt-12 font-display text-xl font-bold">What you get</h3>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.features.map((f: string) => (
                    <div
                      key={f}
                      className="rounded-2xl border border-border bg-surface p-5 text-sm font-semibold"
                    >
                      {f}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <Reveal
            delay={80}
            className="h-fit rounded-3xl border border-border bg-card p-8 shadow-soft"
          >
            <h3 className="font-display text-xl font-bold">Benefits</h3>
            <ul className="mt-5 space-y-4">
              {service.benefits.map((b: string) => (
                <li key={b} className="flex gap-3 text-sm text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <ActionLink href="/contact" className="mt-8 w-full">
              Book free consultation
            </ActionLink>
          </Reveal>
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeading eyebrow="Process" title={<>How we deliver {service.title.toLowerCase()}.</>} align="center" />
        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          {hp.process.map((p, i) => (
            <Reveal key={p} delay={i * 70} className="rounded-2xl border border-border bg-card p-7">
              <span className="font-display text-sm font-bold text-primary">{i + 1}</span>
              <p className="mt-3 text-sm text-muted-foreground">{p}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {study && (
        <Section>
          <Reveal className="overflow-hidden rounded-[2rem] bg-gradient-ink p-10 text-white lg:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Case study · {study.client}
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight lg:text-4xl">
              {study.title}
            </h2>
            <p className="mt-4 max-w-2xl text-white/60">{study.summary}</p>
            <div className="mt-9 flex flex-wrap gap-10">
              {study.results.map((r: string) => (
                <div key={r}>
                  <p className="font-display text-3xl font-bold text-gradient-brand">{r}</p>
                </div>
              ))}
            </div>
            <ActionLink href={`/case-studies/${study.slug}`} className="mt-9">
              Read the case study <ArrowRight className="h-4 w-4" />
            </ActionLink>
          </Reveal>
        </Section>
      )}

      {(serviceFaq.length > 0 || apiFaqs.length > 0) && (
        <Section tone="surface">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading eyebrow="FAQ" title={<>Common questions.</>} />
            <div className="space-y-3">
              {(serviceFaq.length > 0 ? serviceFaq : apiFaqs).slice(0, 5).map(
                (f: Faq) => (
                  <details
                    key={f.q}
                    className="group rounded-2xl border border-border bg-card p-6"
                  >
                    <summary className="flex cursor-pointer items-center justify-between gap-4 font-display font-bold marker:content-none">
                      {f.q}
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-primary transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-4 text-sm text-muted-foreground">{f.a}</p>
                  </details>
                ),
              )}
            </div>
          </div>
        </Section>
      )}

      {related.length > 0 && (
        <Section>
          <SectionHeading
            eyebrow="Related"
            title={<>More {service.category.toLowerCase()} services.</>}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/services/${r.slug}`}
                className="group rounded-3xl border border-border bg-card p-7 hover-lift"
              >
                <h3 className="font-display text-lg font-bold">{r.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{r.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Explore{" "}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <CtaBand title={`Ready to get serious about ${service.title.toLowerCase()}?`} />
    </>
  );
}
