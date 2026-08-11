import type { Metadata } from "next";
import { Section } from "@/components/site/section";
import { PageHero, CtaBand } from "@/components/site/page-hero";
import { getFaqs } from "@/lib/api";
import { FaqList } from "./faq-list";

export const metadata: Metadata = {
  title: "FAQ — Common Questions Answered | Pact Paradox",
  description:
    "If something is missing, ask us directly — we answer within one business day.",
  openGraph: { title: "FAQ — Common Questions Answered | Pact Paradox", url: "/faq" },
  alternates: { canonical: "/faq" },
};

export default async function Faq() {
  const faqs = await getFaqs();

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={<>Questions we get before every kickoff.</>}
        lead="If something is missing, ask us directly — we answer within one business day."
        breadcrumb={[
          { label: "Home", to: "/" },
          { label: "FAQ", to: "/faq" },
        ]}
      />
      <Section>
        <FaqList faqs={faqs} />
      </Section>
      <CtaBand />
    </>
  );
}
