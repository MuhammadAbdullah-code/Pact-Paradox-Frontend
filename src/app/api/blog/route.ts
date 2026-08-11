import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateSlug, generateId } from "@/lib/data-store";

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

export async function GET() {
  const posts = await readData<Post[]>("blog");
  return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Partial<Post>;

    if (!body.title?.trim()) {
      return NextResponse.json(
        { detail: [{ loc: ["body", "title"], msg: "Title is required.", type: "missing" }] },
        { status: 422 },
      );
    }

    const posts = await readData<Post[]>("blog");
    const slug = body.slug?.trim() || generateSlug(body.title);

    if (posts.find((p) => p.slug === slug)) {
      return NextResponse.json(
        { detail: [{ loc: ["body", "slug"], msg: "A post with this slug already exists.", type: "value_error" }] },
        { status: 422 },
      );
    }

    const id = generateId();
    const item: Post = {
      id,
      slug,
      title: body.title.trim(),
      category: body.category ?? "General",
      excerpt: body.excerpt ?? "",
      date: body.date ?? new Date().toISOString().split("T")[0],
      readTime: body.readTime ?? "5 min",
      author: body.author ?? "Pact Paradox",
      body: body.body ?? [],
    };
    posts.push(item);
    await writeData("blog", posts);

    return NextResponse.json({ success: true, message: "Blog post created.", id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { detail: [{ loc: ["body"], msg: "Invalid request body.", type: "parse_error" }] },
      { status: 422 },
    );
  }
}
