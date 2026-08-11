import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateSlug } from "@/lib/data-store";

type Service = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  icon: string;
  category: string;
  description: string;
  features: string[];
  benefits: string[];
  process: string[];
  faq: Record<string, string>[];
};

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const services = await readData<Service[]>("services");
  const service = services.find((s) => s.slug === slug);
  if (!service) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "slug"], msg: "Service not found.", type: "not_found" }] },
      { status: 422 },
    );
  }

  return NextResponse.json({
    ...service,
    faq: service.faq ?? [],
  });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;
    const body = await req.json() as Partial<Service>;
    const services = await readData<Service[]>("services");
    const idx = services.findIndex((s) => s.slug === slug);
    if (idx === -1) {
      return NextResponse.json(
        { detail: [{ loc: ["path", "slug"], msg: "Service not found.", type: "not_found" }] },
        { status: 422 },
      );
    }
    // Partial update — only merge supplied fields
    const newSlug = body.slug?.trim() || (body.title ? generateSlug(body.title) : slug);
    services[idx] = { ...services[idx], ...body, slug: newSlug };
    await writeData("services", services);
    return NextResponse.json({ success: true, message: "Service updated.", id: services[idx].id ?? slug });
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
  const services = await readData<Service[]>("services");
  const target = services.find((s) => s.slug === slug);
  if (!target) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "slug"], msg: "Service not found.", type: "not_found" }] },
      { status: 422 },
    );
  }
  await writeData("services", services.filter((s) => s.slug !== slug));
  return NextResponse.json({ success: true, message: "Service deleted.", id: target.id ?? slug });
}
