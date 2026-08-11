import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/motion";
import { Section } from "@/components/site/section";
import { PageHero, CtaBand } from "@/components/site/page-hero";
import { getBlogPosts } from "@/lib/api";
import type { PostSummary } from "@/lib/api";

export const metadata: Metadata = {
  title: "Blog — Growth Notes & Teardowns | Pact Paradox",
  description:
    "Practical writing on SEO, paid media, creative testing and measurement from the Pact Paradox team.",
  openGraph: {
    title: "Blog — Growth Notes & Teardowns | Pact Paradox",
    url: "/blog",
  },
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  const posts = await getBlogPosts();

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={<>Notes from inside the work.</>}
        lead="No listicles. Just what we learned running campaigns last quarter."
        breadcrumb={[
          { label: "Home", to: "/" },
          { label: "Blog", to: "/blog" },
        ]}
      />

      <Section>
        {posts.length === 0 ? (
          <p className="text-center text-muted-foreground">No posts yet — check back soon.</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p: PostSummary, i: number) => (
              <Reveal key={p.slug} delay={i * 60}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-border bg-card p-8 hover-lift"
                >
                  <span className="w-fit rounded-full bg-accent px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-primary">
                    {p.category}
                  </span>
                  <h2 className="mt-5 font-display text-lg font-bold leading-snug">{p.title}</h2>
                  <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.excerpt}</p>
                  <span className="mt-6 flex items-center justify-between border-t border-border pt-5 text-xs text-muted-foreground">
                    {p.date} · {p.readTime}
                    <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      <CtaBand />
    </>
  );
}
