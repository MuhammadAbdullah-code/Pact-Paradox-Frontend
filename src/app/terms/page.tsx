import type { Metadata } from "next";
import { Section } from "@/components/site/section";
import { PageHero } from "@/components/site/page-hero";

export const metadata: Metadata = {
  title: "Terms of Service | Pact Paradox",
  description: "The terms governing use of the Pact Paradox website and the delivery of our marketing services.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" title={<>Terms of Service</>} lead="Last updated 12 January 2026." breadcrumb={[{ label: "Home", to: "/" }, { label: "Terms of Service", to: "/terms" }]} />
      <Section>
        <div className="mx-auto max-w-3xl space-y-9 leading-relaxed">
          <section><h2 className="font-display text-xl font-bold">Agreement</h2><p className="mt-3 text-muted-foreground">By using this website or engaging our services you accept these terms. Client engagements are additionally governed by a signed statement of work, which takes precedence where the two differ.</p></section>
          <section><h2 className="font-display text-xl font-bold">Services</h2><p className="mt-3 text-muted-foreground">Scope, deliverables, timelines and fees are defined per engagement. Forecasts are informed estimates based on available data and are not guarantees of specific commercial outcomes.</p></section>
          <section><h2 className="font-display text-xl font-bold">Fees and payment</h2><p className="mt-3 text-muted-foreground">Retainers are invoiced monthly in advance and payable within 14 days. Late payment may pause delivery. Project fees follow the milestone schedule in the statement of work.</p></section>
          <section><h2 className="font-display text-xl font-bold">Intellectual property</h2><p className="mt-3 text-muted-foreground">On full payment, ownership of deliverables created specifically for you transfers to you. We retain ownership of our pre-existing frameworks, tooling and internal methodology.</p></section>
          <section><h2 className="font-display text-xl font-bold">Confidentiality</h2><p className="mt-3 text-muted-foreground">Both parties keep commercial, technical and strategic information confidential and use it only for the purposes of the engagement. This survives termination by three years.</p></section>
          <section><h2 className="font-display text-xl font-bold">Termination</h2><p className="mt-3 text-muted-foreground">Either party may terminate a retainer with 30 days written notice. Work completed up to the termination date remains payable, and we hand over assets and documentation in usable formats.</p></section>
          <section><h2 className="font-display text-xl font-bold">Liability</h2><p className="mt-3 text-muted-foreground">Our aggregate liability is limited to the fees paid in the three months preceding the claim. Neither party is liable for indirect or consequential loss.</p></section>
        </div>
      </Section>
    </>
  );
}
