import type { Metadata } from "next";
import { Section } from "@/components/site/section";
import { PageHero } from "@/components/site/page-hero";

export const metadata: Metadata = {
  title: "Privacy Policy | Pact Paradox",
  description: "How Pact Paradox collects, uses, stores and protects personal data across our website and client engagements.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title={<>Privacy Policy</>} lead="Last updated 12 January 2026." breadcrumb={[{ label: "Home", to: "/" }, { label: "Privacy Policy", to: "/privacy" }]} />
      <Section>
        <div className="mx-auto max-w-3xl space-y-9 leading-relaxed">
          <section><h2 className="font-display text-xl font-bold">Information we collect</h2><p className="mt-3 text-muted-foreground">We collect the details you submit through our contact and newsletter forms — name, email, company and the message you send — along with standard analytics data such as pages viewed, referrer and approximate location derived from IP address.</p></section>
          <section><h2 className="font-display text-xl font-bold">How we use it</h2><p className="mt-3 text-muted-foreground">Your information is used to respond to enquiries, deliver contracted services, send requested updates, and improve the performance of this website. We do not sell personal data to anyone, ever.</p></section>
          <section><h2 className="font-display text-xl font-bold">Legal basis</h2><p className="mt-3 text-muted-foreground">We process data under legitimate interest for enquiry handling and analytics, contractual necessity for client delivery, and consent for marketing email. Consent can be withdrawn at any time.</p></section>
          <section><h2 className="font-display text-xl font-bold">Data sharing</h2><p className="mt-3 text-muted-foreground">Limited data is shared with processors that help us operate: hosting, email delivery, analytics and CRM providers. Each is bound by a data processing agreement and processes data only on our instruction.</p></section>
          <section><h2 className="font-display text-xl font-bold">Retention</h2><p className="mt-3 text-muted-foreground">Enquiry records are held for 24 months. Client records are held for the duration of the engagement plus seven years where required for accounting. Analytics data is retained for 14 months.</p></section>
          <section><h2 className="font-display text-xl font-bold">Your rights</h2><p className="mt-3 text-muted-foreground">You may request access, correction, deletion, restriction or portability of your data, and object to processing. Contact hello@pactparadox.com and we will respond within 30 days.</p></section>
          <section><h2 className="font-display text-xl font-bold">Security</h2><p className="mt-3 text-muted-foreground">Data is encrypted in transit, access is role-restricted, and credentials are rotated on a fixed schedule. Any breach affecting personal data is reported to the relevant authority within 72 hours.</p></section>
        </div>
      </Section>
    </>
  );
}
