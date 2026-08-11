import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { Section, SectionHeading } from "@/components/site/section";
import { PageHero, CtaBand } from "@/components/site/page-hero";
import { ActionAnchor, ActionLink } from "@/components/site/action";
import { getProjects, getProject } from "@/lib/api";

export async function generateStaticParams() {
  try {
    const projects = await getProjects();
    return projects.map((p) => ({ slug: p.slug }));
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
    const project = await getProject(slug);
    const t = `${project.client} — ${project.category} Project | Pact Paradox`;
    return {
      title: t,
      description: project.summary,
      openGraph: {
        title: t,
        description: project.summary,
        type: "article",
        url: `/portfolio/${project.slug}`,
      },
      alternates: { canonical: `/portfolio/${project.slug}` },
    };
  } catch {
    return { title: "Project not found" };
  }
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let project;
  try {
    project = await getProject(slug);
  } catch {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={`${project.category} · ${project.year}`}
        title={project.title}
        lead={project.summary}
        breadcrumb={[
          { label: "Home", to: "/" },
          { label: "Portfolio", to: "/portfolio" },
        ]}
      >
        <ActionAnchor
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer noopener"
          size="lg"
        >
          Live preview <ExternalLink className="h-4 w-4" />
        </ActionAnchor>
        <ActionLink href="/contact" size="lg" variant="ghostLight">
          Start something similar
        </ActionLink>
      </PageHero>

      <Section>
        <div className="grid gap-6 sm:grid-cols-3">
          {project.stats.map((s: string) => (
            <div key={s} className="rounded-3xl border border-border bg-card p-8">
              <p className="font-display text-4xl font-bold text-primary">{s}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeading eyebrow="Before & after" title={<>What changed.</>} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
              Before
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{project.before}</p>
          </div>
          <div className="rounded-3xl border border-primary/30 bg-gradient-ink p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">After</p>
            <p className="mt-4 text-lg leading-relaxed">{project.after}</p>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
