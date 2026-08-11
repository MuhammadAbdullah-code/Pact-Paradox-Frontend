import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Star, Check, Sparkles, Quote,
  ShieldCheck, Trophy, Search, Megaphone, PenTool, Code2, BarChart3, Mail,
  type LucideIcon,
} from "lucide-react";
import { HeroSlider } from "@/components/site/hero-slider";
import { ActionLink } from "@/components/site/action";
import { Section, SectionHeading, Eyebrow } from "@/components/site/section";
import { Counter, Reveal } from "@/components/site/motion";
import { CtaBand } from "@/components/site/page-hero";
import { getProjects, getCaseStudies, getTestimonials, getFaqs, getHomepageData } from "@/lib/api";
import type { ProjectSummary, CaseStudySummary, Testimonial, Faq, HomepageData } from "@/lib/api";
import { NewsletterForm } from "./newsletter-form";

const description = "Pact Paradox is a premium digital marketing agency delivering SEO, paid media, brand and web builds that move revenue. 240+ brands scaled, 97% retention.";

export const metadata: Metadata = {
  title: "Pact Paradox — Premium Digital Marketing Agency",
  description,
  openGraph: { title: "Pact Paradox — Premium Digital Marketing Agency", description, url: "/" },
  alternates: { canonical: "/" },
};

const pillars: { icon: LucideIcon; title: string; text: string; slug: string }[] = [
  { icon: Search, title: "Search & SEO", text: "Technical foundations, topical authority and digital PR that compounds.", slug: "seo" },
  { icon: Megaphone, title: "Paid Media", text: "Google, Meta and TikTok managed to contribution margin, not spend.", slug: "google-ads" },
  { icon: PenTool, title: "Brand & Creative", text: "Positioning, identity and campaign work with a premium finish.", slug: "brand-strategy" },
  { icon: Code2, title: "Web & Commerce", text: "Fast, accessible builds on Shopify, WordPress and headless stacks.", slug: "website-development" },
  { icon: BarChart3, title: "CRO & Analytics", text: "Server-side measurement and experimentation that lifts revenue per session.", slug: "conversion-rate-optimization" },
  { icon: Mail, title: "Lifecycle", text: "Email, SMS and automation that turn one purchase into many.", slug: "email-marketing" },
];

const reasons = [
  { title: "Senior people, always", text: "The strategists who pitch you are the ones who run the work. No junior handoff, ever." },
  { title: "Flat fees, no spend cut", text: "We never take a percentage of media. The incentive stays pointed at your profit." },
  { title: "Forecasts, not promises", text: "Every plan ships with a model showing expected range, timeline and assumptions." },
  { title: "You own everything", text: "Accounts, creative, documentation and data warehouses are yours from day one." },
];

export default async function Home() {
  const [projects, caseStudies, testimonials, faqs, hp] = await Promise.all([
    getProjects().catch(() => [] as ProjectSummary[]),
    getCaseStudies().catch(() => [] as CaseStudySummary[]),
    getTestimonials().catch(() => [] as Testimonial[]),
    getFaqs().catch(() => [] as Faq[]),
    getHomepageData().catch(() => ({
      awards: [], certifications: [], clients: [], industries: [], process: [], stats: [],
      contact_info: { email: "", phone: "", address: "", hours: "", website: "", social: {} },
    } as HomepageData)),
  ]);
  return (
    <>
      <HeroSlider />

      {/* CLIENT MARQUEE */}
      <section className="border-y border-border bg-surface py-10">
        <p className="container-x text-center text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
          Trusted by businesses scaling past their category
        </p>
        <div className="relative mt-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="marquee-track flex w-max gap-16 pr-16">
            {[...hp.clients, ...hp.clients].map((c, i) => (
              <span key={`${c}-${i}`} className="font-display text-xl font-bold tracking-tight text-foreground/35">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="What we do" title={<>Six disciplines. One accountable growth function.</>} lead="Specialist teams that actually talk to each other, so your search, media, creative and site all pull in the same direction." />
          <Reveal delay={100}><ActionLink href="/services" variant="outline">All 21 services <ArrowUpRight className="h-4 w-4" /></ActionLink></Reveal>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 60}>
              <Link href={`/services/${p.slug}`} className="card-premium group block h-full overflow-hidden p-8">
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-accent text-primary shadow-soft transition-all duration-400 group-hover:bg-gradient-brand group-hover:text-primary-foreground group-hover:shadow-brand">
                  <p.icon className="h-6 w-6" />
                </span>
                <h3 className="relative mt-7 font-display text-xl font-bold tracking-tight">{p.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                <span className="relative mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Explore service
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-primary/25 bg-accent transition-all duration-300 group-hover:bg-gradient-brand group-hover:text-primary-foreground">
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* WHY + STATS */}
      <Section tone="ink" className="overflow-hidden">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-[0.12]" />
        <div className="relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading tone="light" eyebrow="Why Pact Paradox" title={<>Agencies sell activity. We sell outcomes.</>} lead="Four commitments we put in writing on every engagement — because they are the reason clients stay an average of 3.4 years." />
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 70}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors duration-300 hover:border-primary/40 hover:bg-white/[0.07]">
                  <Check className="h-5 w-5 text-primary" />
                  <h3 className="mt-4 font-display text-lg font-bold text-white">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="relative mt-16 grid gap-8 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {hp.stats.map((s, i) => (
            <Reveal key={s} delay={i * 80}>
              <p className="font-display text-4xl font-bold text-gradient-brand lg:text-5xl">{s}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* PORTFOLIO PREVIEW */}
      <Section tone="surface">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Selected work" title={<>Work that survives a board meeting.</>} />
          <Reveal><ActionLink href="/portfolio" variant="outline">View portfolio <ArrowUpRight className="h-4 w-4" /></ActionLink></Reveal>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <Link href={`/portfolio/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card hover-lift">
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-ink">
                  <div className="absolute inset-0 grid-lines opacity-25" />
                  <div className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-primary/30 blur-3xl transition-transform duration-700 group-hover:scale-125" />
                  <div className="relative flex h-full flex-col justify-between p-7 text-white">
                    <span className="w-fit rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em]">{p.category}</span>
                    <div>
                      <p className="font-display text-4xl font-bold text-gradient-brand">{p.stats[0]}</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{p.client}</p>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug">{p.title}</h3>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">View project <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CASE STUDY PREVIEW */}
      <Section>
        <SectionHeading eyebrow="Case studies" title={<>The full story, numbers included.</>} lead="Problem, strategy, execution and outcome — documented the way we would want to read it." />
        <div className="mt-14 space-y-5">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={i * 70}>
              <Link href={`/case-studies/${c.slug}`} className="group grid items-center gap-8 rounded-3xl border border-border bg-card p-7 transition-all duration-500 hover:border-primary/40 hover:shadow-lift lg:grid-cols-[1fr_auto] lg:p-9">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em]">
                    <span className="text-primary">{c.client}</span>
                    <span className="text-muted-foreground">{c.industry}</span>
                  </div>
                  <h3 className="mt-3 max-w-2xl font-display text-2xl font-bold leading-tight lg:text-3xl">{c.title}</h3>
                  <p className="mt-3 max-w-2xl text-sm text-muted-foreground">{c.summary}</p>
                </div>
                <div className="flex flex-wrap gap-8">
                  {c.results.slice(0, 3).map((r: string) => (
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

      {/* TESTIMONIALS */}
      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading eyebrow="Client voices" title={<>4.9 stars, 168 reviews, 97% retention.</>} />
            <Reveal delay={100}>
              <div className="mt-8 rounded-3xl border border-border bg-card p-7 shadow-soft">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent font-display font-bold text-primary">G</span>
                  <div>
                    <p className="font-semibold">Google Reviews</p>
                    <div className="flex items-center gap-1.5 text-primary">
                      {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                      <span className="ml-1 text-xs text-muted-foreground">4.9 / 5</span>
                    </div>
                  </div>
                </div>
                <p className="mt-5 text-sm text-muted-foreground">Verified reviews from clients across SaaS, e-commerce, professional services and logistics.</p>
                <ActionLink href="/testimonials" variant="outline" size="sm" className="mt-6">Read all reviews</ActionLink>
              </div>
            </Reveal>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {testimonials.slice(0, 4).map((t, i) => (
              <Reveal key={t.name} delay={i * 70}>
                <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 hover-lift">
                  <Quote className="h-6 w-6 text-primary/40" />
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">&ldquo;{t.text}&rdquo;</blockquote>
                  <figcaption className="mt-6 border-t border-border pt-4">
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}, {t.company}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* AWARDS + CERTS */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Recognition" title={<>Awards our clients earned for us.</>} />
            <div className="mt-9 space-y-3">
              {hp.awards.map((a, i) => (
                <Reveal key={a} delay={i * 60}>
                  <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
                    <Trophy className="h-5 w-5 shrink-0 text-primary" />
                    <p className="font-semibold">{a}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Certifications" title={<>Certified where it counts.</>} />
            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {hp.certifications.map((c, i) => (
                <Reveal key={c} delay={i * 50}>
                  <div className="flex h-full items-center gap-3 rounded-2xl border border-border bg-surface p-5 text-sm font-semibold">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-primary" /><span className="min-w-0">{c}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* PROCESS */}
      <Section tone="surface">
        <SectionHeading eyebrow="How we work" title={<>A process built to remove the guesswork.</>} lead="Four stages, clearly scoped, with a decision point at the end of each one." align="center" />
        <div className="relative mt-16 grid gap-6 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-border lg:block" />
          {hp.process.map((p, i) => (
            <Reveal key={p} delay={i * 90} className="relative">
              <span className="relative z-10 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-brand font-display text-lg font-bold text-primary-foreground shadow-brand">{i + 1}</span>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{p}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* INDUSTRIES */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Industries" title={<>Category fluency from day one.</>} lead="We only take on clients in sectors where we already understand the buyer, the maths and the competition." />
          <div className="flex flex-wrap gap-3 self-center">
            {hp.industries.map((ind, i) => (
              <Reveal key={ind} delay={i * 35}>
                <span className="inline-flex rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold transition-colors duration-300 hover:border-primary hover:text-primary">{ind}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQ PREVIEW */}
      <Section tone="surface">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title={<>Questions we get asked before signing.</>} />
            <Reveal delay={100}><ActionLink href="/faq" variant="outline" className="mt-8">All questions <ArrowUpRight className="h-4 w-4" /></ActionLink></Reveal>
          </div>
          <div className="space-y-3">
            {faqs.slice(0, 5).map((f, i) => (
              <Reveal key={f.q} delay={i * 60}>
                <details className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-bold marker:content-none">
                    {f.q}
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-primary transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* NEWSLETTER */}
      <Section>
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-10 lg:p-14">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/15 blur-[90px]" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <Eyebrow><Sparkles className="h-3 w-3" /> The Monthly Pact</Eyebrow>
              <h2 className="mt-5 max-w-xl text-balance font-display text-3xl font-bold leading-tight lg:text-4xl">One email a month. Only the tests that taught us something.</h2>
              <p className="mt-4 max-w-lg text-muted-foreground">Real numbers from real accounts, plus the reasoning. No recycled listicles, no sales sequence.</p>
            </div>
            <NewsletterForm />
          </div>
        </Reveal>
      </Section>

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "Pact Paradox",
            description,
            telephone: hp.contact_info.phone,
            email: hp.contact_info.email,
            address: { "@type": "PostalAddress", streetAddress: hp.contact_info.address },
            aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "168" },
          }),
        }}
      />
    </>
  );
}
