import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateSlug } from "@/lib/data-store";

type Post = {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  body: { heading: string; text: string }[];
};

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const posts = await readData<Post[]>("blog");
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "slug"], msg: "Blog post not found.", type: "not_found" }] },
      { status: 422 },
    );
  }
  return NextResponse.json(post);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;
    const body = await req.json() as Partial<Post>;
    const posts = await readData<Post[]>("blog");
    const idx = posts.findIndex((p) => p.slug === slug);
    if (idx === -1) {
      return NextResponse.json(
        { detail: [{ loc: ["path", "slug"], msg: "Blog post not found.", type: "not_found" }] },
        { status: 422 },
      );
    }
    const newSlug = body.slug?.trim() || (body.title ? generateSlug(body.title) : slug);
    posts[idx] = { ...posts[idx], ...body, slug: newSlug };
    await writeData("blog", posts);
    return NextResponse.json({ success: true, message: "Blog post updated.", id: posts[idx].id ?? slug });
  } catch {
    return NextResponse.json(
      { detail: [{ loc: ["body"], msg: "Invalid request body.", type: "parse_error" }] },
      { status: 422 },
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const posts = await readData<Post[]>("blog");
  const target = posts.find((p) => p.slug === slug);
  if (!target) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "slug"], msg: "Blog post not found.", type: "not_found" }] },
      { status: 422 },
    );
  }
  await writeData("blog", posts.filter((p) => p.slug !== slug));
  return NextResponse.json({ success: true, message: "Blog post deleted.", id: target.id ?? slug });
}
