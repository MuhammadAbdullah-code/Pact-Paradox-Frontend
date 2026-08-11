import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateSlug } from "@/lib/data-store";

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

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const projects = await readData<Project[]>("portfolio");
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "slug"], msg: "Portfolio item not found.", type: "not_found" }] },
      { status: 422 },
    );
  }
  return NextResponse.json(project);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;
    const body = await req.json() as Partial<Project>;
    const projects = await readData<Project[]>("portfolio");
    const idx = projects.findIndex((p) => p.slug === slug);
    if (idx === -1) {
      return NextResponse.json(
        { detail: [{ loc: ["path", "slug"], msg: "Portfolio item not found.", type: "not_found" }] },
        { status: 422 },
      );
    }
    const newSlug = body.slug?.trim() || (body.title ? generateSlug(body.title) : slug);
    projects[idx] = { ...projects[idx], ...body, slug: newSlug };
    await writeData("portfolio", projects);
    return NextResponse.json({ success: true, message: "Portfolio item updated.", id: projects[idx].id ?? slug });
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
  const projects = await readData<Project[]>("portfolio");
  const target = projects.find((p) => p.slug === slug);
  if (!target) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "slug"], msg: "Portfolio item not found.", type: "not_found" }] },
      { status: 422 },
    );
  }
  await writeData("portfolio", projects.filter((p) => p.slug !== slug));
  return NextResponse.json({ success: true, message: "Portfolio item deleted.", id: target.id ?? slug });
}
