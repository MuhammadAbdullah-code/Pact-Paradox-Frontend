import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateSlug, generateId } from "@/lib/data-store";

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

export async function GET() {
  const items = await readData<CaseStudy[]>("case-studies");
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Partial<CaseStudy>;

    const errors: { loc: string[]; msg: string; type: string }[] = [];
    if (!body.client?.trim()) errors.push({ loc: ["body", "client"], msg: "Client is required.", type: "missing" });
    if (!body.title?.trim()) errors.push({ loc: ["body", "title"], msg: "Title is required.", type: "missing" });
    if (errors.length > 0) return NextResponse.json({ detail: errors }, { status: 422 });

    const items = await readData<CaseStudy[]>("case-studies");
    const slug = body.slug?.trim() || generateSlug(`${body.client}-${body.title}`);

    if (items.find((i) => i.slug === slug)) {
      return NextResponse.json(
        { detail: [{ loc: ["body", "slug"], msg: "A case study with this slug already exists.", type: "value_error" }] },
        { status: 422 },
      );
    }

    const id = generateId();
    const item: CaseStudy = {
      id,
      slug,
      client: body.client!.trim(),
      industry: body.industry ?? "",
      title: body.title!.trim(),
      summary: body.summary ?? "",
      results: body.results ?? [],
      problem: body.problem ?? "",
      strategy: body.strategy ?? [],
      execution: body.execution ?? [],
      timeline: body.timeline ?? [],
      growth: body.growth ?? [],
      outcome: body.outcome ?? "",
      quote: body.quote ?? "",
    };
    items.push(item);
    await writeData("case-studies", items);

    return NextResponse.json({ success: true, message: "Case study created.", id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { detail: [{ loc: ["body"], msg: "Invalid request body.", type: "parse_error" }] },
      { status: 422 },
    );
  }
}
