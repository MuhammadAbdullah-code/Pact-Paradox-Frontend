import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateSlug } from "@/lib/data-store";

type CaseStudy = {
  id: string;
  slug: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
  results: string[];
  problem: string;
  strategy: string[];
  execution: string[];
  timeline: string[];
  growth: string[];
  outcome: string;
  quote: string;
};

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const items = await readData<CaseStudy[]>("case-studies");
  const item = items.find((i) => i.slug === slug);
  if (!item) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "slug"], msg: "Case study not found.", type: "not_found" }] },
      { status: 422 },
    );
  }
  return NextResponse.json(item);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;
    const body = await req.json() as Partial<CaseStudy>;
    const items = await readData<CaseStudy[]>("case-studies");
    const idx = items.findIndex((i) => i.slug === slug);
    if (idx === -1) {
      return NextResponse.json(
        { detail: [{ loc: ["path", "slug"], msg: "Case study not found.", type: "not_found" }] },
        { status: 422 },
      );
    }
    const newSlug = body.slug?.trim() || (body.title ? generateSlug(body.title) : slug);
    items[idx] = { ...items[idx], ...body, slug: newSlug };
    await writeData("case-studies", items);
    return NextResponse.json({ success: true, message: "Case study updated.", id: items[idx].id ?? slug });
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
  const items = await readData<CaseStudy[]>("case-studies");
  const target = items.find((i) => i.slug === slug);
  if (!target) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "slug"], msg: "Case study not found.", type: "not_found" }] },
      { status: 422 },
    );
  }
  await writeData("case-studies", items.filter((i) => i.slug !== slug));
  return NextResponse.json({ success: true, message: "Case study deleted.", id: target.id ?? slug });
}
