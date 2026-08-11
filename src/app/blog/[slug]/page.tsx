import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Section } from "@/components/site/section";
import { PageHero, CtaBand } from "@/components/site/page-hero";
import { getBlogPosts, getBlogPost } from "@/lib/api";
import type { PostSummary } from "@/lib/api";

export async function generateStaticParams() {
  try {
    const posts = await getBlogPosts();
    return posts.map((p) => ({ slug: p.slug }));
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
    const post = await getBlogPost(slug);
    return {
      title: post.title,
      description: post.excerpt,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        type: "article",
        url: `/blog/${post.slug}`,
      },
      alternates: { canonical: `/blog/${post.slug}` },
    };
  } catch {
    return { title: "Article not found" };
  }
}

export default async function Post({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let post;
  try {
    post = await getBlogPost(slug);
  } catch {
    notFound();
  }

  // Fetch all posts for "Keep reading" section
  const allPosts = await getBlogPosts().catch(() => [] as PostSummary[]);
  const more = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        lead={post.excerpt}
        breadcrumb={[
          { label: "Home", to: "/" },
          { label: "Blog", to: "/blog" },
        ]}
      />

      <Section>
        <div className="mx-auto max-w-3xl">
          <p className="text-sm text-muted-foreground">
            By {post.author} · {post.date} · {post.readTime}
          </p>
          <div className="mt-10 space-y-9">
            {post.body.map((block: { heading: string; text: string }) => (
              <section key={block.heading}>
                <h2 className="font-display text-2xl font-bold">{block.heading}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{block.text}</p>
              </section>
            ))}
          </div>
        </div>
      </Section>

      {more.length > 0 && (
        <Section tone="surface">
          <h2 className="font-display text-2xl font-bold">Keep reading</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {more.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="rounded-3xl border border-border bg-card p-7 hover-lift"
              >
                <h3 className="font-display text-lg font-bold leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.readTime}</p>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <CtaBand />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            datePublished: post.date,
            author: { "@type": "Person", name: post.author },
          }),
        }}
      />
    </>
  );
}
