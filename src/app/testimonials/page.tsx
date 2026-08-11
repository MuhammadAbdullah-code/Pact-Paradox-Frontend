import type { Metadata } from "next";
import { Star } from "lucide-react";
import { Reveal } from "@/components/site/motion";
import { Section } from "@/components/site/section";
import { PageHero, CtaBand } from "@/components/site/page-hero";
import { getTestimonials } from "@/lib/api";
import type { Testimonial } from "@/lib/api";

export const metadata: Metadata = {
  title: "Testimonials — What Our Clients Say | Pact Paradox",
  description:
    "Unedited feedback from founders, CMOs and growth leads who work with Pact Paradox every week.",
  openGraph: {
    title: "Testimonials — What Our Clients Say | Pact Paradox",
    url: "/testimonials",
  },
  alternates: { canonical: "/testimonials" },
};

export default async function Testimonials() {
  const testimonials = await getTestimonials();

  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title={<>What clients say when we are not in the room.</>}
        lead="Collected at quarterly reviews and published without edits."
        breadcrumb={[
          { label: "Home", to: "/" },
          { label: "Testimonials", to: "/testimonials" },
        ]}
      />

      <Section>
        {testimonials.length === 0 ? (
          <p className="text-center text-muted-foreground">No testimonials yet.</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t: Testimonial, i: number) => (
              <Reveal key={`${t.name}-${i}`} delay={i * 60}>
                <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-8 hover-lift">
                  <div className="flex gap-1 text-primary">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    &quot;{t.text}&quot;
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-3 border-t border-border pt-6">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-brand font-display text-sm font-bold text-primary-foreground">
                      {t.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{t.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {t.role}, {t.company}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      <CtaBand />
    </>
  );
}
