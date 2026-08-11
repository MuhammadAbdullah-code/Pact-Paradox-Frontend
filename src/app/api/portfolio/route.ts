import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateSlug, generateId } from "@/lib/data-store";

type Project = {
  id: string;
  slug: string;
  title: string;
  client: string;
  year: number;
  category: string;
  summary: string;
  stats: string[];
  liveUrl: string;
  before: string;
  after: string;
};

export async function GET() {
  const projects = await readData<Project[]>("portfolio");
  return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Partial<Project>;

    if (!body.title?.trim()) {
      return NextResponse.json(
        { detail: [{ loc: ["body", "title"], msg: "Title is required.", type: "missing" }] },
        { status: 422 },
      );
    }

    const projects = await readData<Project[]>("portfolio");
    const slug = body.slug?.trim() || generateSlug(body.title);

    if (projects.find((p) => p.slug === slug)) {
      return NextResponse.json(
        { detail: [{ loc: ["body", "slug"], msg: "A project with this slug already exists.", type: "value_error" }] },
        { status: 422 },
      );
    }

    const id = generateId();
    const item: Project = {
      id,
      slug,
      title: body.title.trim(),
      client: body.client ?? "",
      year: body.year ?? new Date().getFullYear(),
      category: body.category ?? "SEO",
      summary: body.summary ?? "",
      stats: body.stats ?? [],
      liveUrl: body.liveUrl ?? "",
      before: body.before ?? "",
      after: body.after ?? "",
    };
    projects.push(item);
    await writeData("portfolio", projects);

    return NextResponse.json({ success: true, message: "Portfolio item created.", id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { detail: [{ loc: ["body"], msg: "Invalid request body.", type: "parse_error" }] },
      { status: 422 },
    );
  }
}
