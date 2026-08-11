import type { Metadata } from "next";
import { Section } from "@/components/site/section";
import { PageHero } from "@/components/site/page-hero";

export const metadata: Metadata = {
  title: "Cookie Policy | Pact Paradox",
  description: "Which cookies the Pact Paradox website uses, what they do, and how to control them in your browser.",
  alternates: { canonical: "/cookies" },
};

export default function Cookies() {
  return (
    <>
      <PageHero eyebrow="Legal" title={<>Cookie Policy</>} lead="Last updated 12 January 2026." breadcrumb={[{ label: "Home", to: "/" }, { label: "Cookie Policy", to: "/cookies" }]} />
      <Section>
        <div className="mx-auto max-w-3xl space-y-9 leading-relaxed">
          <section><h2 className="font-display text-xl font-bold">What cookies are</h2><p className="mt-3 text-muted-foreground">Cookies are small text files stored by your browser. They let a site remember preferences, keep sessions active and understand how pages are used.</p></section>
          <section><h2 className="font-display text-xl font-bold">Essential cookies</h2><p className="mt-3 text-muted-foreground">Required for the site to function — routing, security and form submission. These cannot be disabled without breaking core functionality.</p></section>
          <section><h2 className="font-display text-xl font-bold">Analytics cookies</h2><p className="mt-3 text-muted-foreground">Used to count visits, measure page performance and understand which content is useful. Data is aggregated and never used to identify an individual visitor.</p></section>
          <section><h2 className="font-display text-xl font-bold">Marketing cookies</h2><p className="mt-3 text-muted-foreground">Set only where you have consented. They allow us to measure the effectiveness of campaigns and avoid showing repetitive advertising.</p></section>
          <section><h2 className="font-display text-xl font-bold">Managing cookies</h2><p className="mt-3 text-muted-foreground">You can clear or block cookies in your browser settings at any time. Blocking analytics and marketing cookies will not affect your ability to use the website.</p></section>
          <section><h2 className="font-display text-xl font-bold">Third parties</h2><p className="mt-3 text-muted-foreground">Some cookies are set by providers we use for analytics and video embedding. Their own policies govern that processing; we keep the list of providers current on request.</p></section>
          <section><h2 className="font-display text-xl font-bold">Changes</h2><p className="mt-3 text-muted-foreground">We review this policy whenever our tooling changes, and at least annually. The date of the most recent review is available on request at hello@pactparadox.com.</p></section>
        </div>
      </Section>
    </>
  );
}
