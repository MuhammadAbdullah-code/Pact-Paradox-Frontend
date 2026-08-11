import type { Metadata } from "next";
import { Section } from "@/components/site/section";
import { PageHero, CtaBand } from "@/components/site/page-hero";
import { ActionLink } from "@/components/site/action";
import { getProjects } from "@/lib/api";
import { PortfolioList } from "./portfolio-list";

export const metadata: Metadata = {
  title: "Portfolio — Client Work & Results | Pact Paradox",
  description:
    "Every project shipped with a measurement plan, so the results are numbers rather than adjectives.",
  openGraph: { title: "Portfolio — Client Work & Results | Pact Paradox", url: "/portfolio" },
  alternates: { canonical: "/portfolio" },
};

export default async function Portfolio() {
  const projects = await getProjects();

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={<>Work with receipts attached.</>}
        lead="Every project below shipped with a measurement plan, so the results are numbers rather than adjectives."
        breadcrumb={[
          { label: "Home", to: "/" },
          { label: "Portfolio", to: "/portfolio" },
        ]}
      >
        <ActionLink href="/contact" size="lg">
          Start a project
        </ActionLink>
      </PageHero>

      <Section>
        <PortfolioList projects={projects} />
      </Section>

      <CtaBand />
    </>
  );
}
