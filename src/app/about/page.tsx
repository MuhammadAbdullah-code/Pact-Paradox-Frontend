import type { Metadata } from "next";
import { Reveal } from "@/components/site/motion";
import { Section, SectionHeading } from "@/components/site/section";
import { PageHero, CtaBand } from "@/components/site/page-hero";
import { ActionLink } from "@/components/site/action";
import officeImageData from "@/assets/office.jpg";
import { imgSrc } from "@/lib/img";
import { getHomepageData, getTeam, getValues } from "@/lib/api";
import type { TeamMember, Value } from "@/lib/api";

const officeImage = imgSrc(officeImageData);

export const metadata: Metadata = {
  title: "About Pact Paradox — A Premium Growth Agency",
  description: "Founded in 2014, Pact Paradox pairs senior strategists with in-house creative and engineering to grow ambitious brands. Meet the team and our values.",
  openGraph: { title: "About Pact Paradox — A Premium Growth Agency", url: "/about" },
  alternates: { canonical: "/about" },
};

const timeline = [
  { year: "2014", title: "Two people, one spare room", text: "Founded on a simple pact: never bill for activity that cannot be tied to revenue." },
  { year: "2017", title: "First $10M client outcome", text: "A logistics client crossed eight figures of attributable pipeline from organic search." },
  { year: "2020", title: "Creative studio opens", text: "Design and production brought in-house so strategy and craft never get separated." },
  { year: "2023", title: "Measurement practice", text: "Warehouse-backed analytics became a standalone discipline inside the agency." },
  { year: "2026", title: "240 brands and counting", text: "Now 46 specialists across growth, creative, engineering and analytics." },
];

export default async function About() {
  const [hp, team, values] = await Promise.all([
    getHomepageData().catch(() => ({
      awards: [], certifications: [], clients: [], industries: [], process: [], stats: [],
      contact_info: { email: "", phone: "", address: "", hours: "", website: "", social: {} },
    })),
    getTeam().catch(() => [] as TeamMember[]),
    getValues().catch(() => [] as Value[]),
  ]);

  return (
    <>
      <PageHero eyebrow="About us" title={<>We built the agency we could never hire.</>} lead="Senior operators, in-house craft and an allergy to vanity metrics. That combination is the whole strategy." breadcrumb={[{ label: "Home", to: "/" }, { label: "About", to: "/about" }]}>
        <ActionLink href="/contact" size="lg">Work with us</ActionLink>
        <ActionLink href="/case-studies" size="lg" variant="ghostLight">See our results</ActionLink>
      </PageHero>

      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={officeImage} alt="The Pact Paradox studio" width={1400} height={900} loading="lazy" className="w-full rounded-[2rem] border border-border object-cover shadow-lift" />
          </Reveal>
          <div>
            <SectionHeading eyebrow="Our story" title={<>Started because good work kept getting diluted.</>} lead="Both founders came from large networks where the people who won the business were never the people who did it. We built the opposite." />
            <div className="mt-8 space-y-4 text-muted-foreground">
              <p>Twelve years later the model has not changed: small senior teams, complete ownership of outcomes, and a refusal to sell hours that do not move a number.</p>
              <p>Today 46 specialists work across search, paid media, brand, engineering and analytics — all in-house, all accountable to the same forecast.</p>
            </div>
            {hp.stats.length > 0 && (
              <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-8">
                {hp.stats.map((s) => (
                  <div key={s}>
                    <dt className="font-display text-3xl font-bold text-primary">{s}</dt>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-3xl border border-border bg-card p-9">
            <h2 className="font-display text-2xl font-bold">Our mission</h2>
            <p className="mt-4 text-muted-foreground">To make growth predictable for brands that deserve to be bigger than they are — by pairing strategic honesty with execution most agencies cannot staff.</p>
          </Reveal>
          <Reveal delay={80} className="rounded-3xl border border-border bg-card p-9">
            <h2 className="font-display text-2xl font-bold">Our vision</h2>
            <p className="mt-4 text-muted-foreground">An agency category where fees are tied to outcomes, forecasts are published, and clients never wonder what they are paying for.</p>
          </Reveal>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v: Value, i: number) => (
            <Reveal key={v.title} delay={i * 70}>
              <div className="h-full rounded-2xl border border-border bg-card p-7 hover-lift">
                <h3 className="font-display text-lg font-bold">{v.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{v.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Timeline" title={<>Twelve years, one pact.</>} />
        <div className="mt-14 space-y-4">
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * 60}>
              <div className="grid gap-4 rounded-2xl border border-border bg-card p-7 sm:grid-cols-[8rem_1fr]">
                <span className="font-display text-2xl font-bold text-primary">{t.year}</span>
                <div><h3 className="font-display text-lg font-bold">{t.title}</h3><p className="mt-2 text-sm text-muted-foreground">{t.text}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <SectionHeading eyebrow="Leadership & team" title={<>The people who will actually run your account.</>} align="center" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m: TeamMember, i: number) => (
            <Reveal key={m.name} delay={i * 60}>
              <div className="group h-full overflow-hidden rounded-3xl border border-border bg-card p-8 hover-lift">
                {m.avatar ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={m.avatar}
                    alt={m.name}
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-2xl object-cover"
                  />
                ) : (
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-brand font-display text-xl font-bold text-primary-foreground">
                    {m.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                )}
                <h3 className="mt-6 font-display text-lg font-bold">{m.name}</h3>
                <p className="text-sm font-semibold text-primary">{m.role}</p>
                <p className="mt-3 text-sm text-muted-foreground">{m.bio}</p>
                {m.linkedin && (
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-4 inline-flex text-xs font-semibold text-primary hover:underline"
                  >
                    LinkedIn →
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Culture" title={<>Craft, candour and reasonable hours.</>} lead="We hire for judgement, keep teams small, and protect focus time. Good work rarely comes from exhausted people." />
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              <li>· Four-day deep work weeks with Fridays reserved for research</li>
              <li>· Annual learning budget and conference speaking encouraged</li>
              <li>· Every specialist presents one internal teardown per quarter</li>
              <li>· Remote-friendly, with a studio for the work that needs a room</li>
            </ul>
          </div>
          {hp.awards.length > 0 && (
            <div>
              <SectionHeading eyebrow="Achievements" title={<>Why clients trust us.</>} />
              <div className="mt-8 space-y-3">
                {hp.awards.map((a) => (
                  <div key={a} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5">
                    <p className="font-semibold">{a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        {hp.process.length > 0 && (
          <div className="mt-16 grid gap-6 lg:grid-cols-4">
            {hp.process.map((p, i) => (
              <Reveal key={p} delay={i * 70} className="rounded-2xl border border-border bg-card p-7">
                <span className="font-display text-sm font-bold text-primary">{i + 1}</span>
                <p className="mt-3 text-sm text-muted-foreground">{p}</p>
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      <CtaBand />
    </>
  );
}
