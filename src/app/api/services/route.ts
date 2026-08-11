import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateSlug, generateId } from "@/lib/data-store";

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

export async function GET() {
  const services = await readData<Service[]>("services");
  return NextResponse.json(services);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Partial<Service>;

    if (!body.title?.trim()) {
      return NextResponse.json(
        { detail: [{ loc: ["body", "title"], msg: "Title is required.", type: "missing" }] },
        { status: 422 },
      );
    }

    const services = await readData<Service[]>("services");
    const slug = body.slug?.trim() || generateSlug(body.title);

    if (services.find((s) => s.slug === slug)) {
      return NextResponse.json(
        { detail: [{ loc: ["body", "slug"], msg: "A service with this slug already exists.", type: "value_error" }] },
        { status: 422 },
      );
    }

    const id = generateId();
    const item: Service = {
      id,
      slug,
      title: body.title.trim(),
      tagline: body.tagline ?? "",
      icon: body.icon ?? "Briefcase",
      category: body.category ?? "Performance",
      description: body.description ?? "",
      features: body.features ?? [],
      benefits: body.benefits ?? [],
      process: body.process ?? [],
      faq: body.faq ?? [],
    };
    services.push(item);
    await writeData("services", services);

    return NextResponse.json(
      { success: true, message: "Service created.", id },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { detail: [{ loc: ["body"], msg: "Invalid request body.", type: "parse_error" }] },
      { status: 422 },
    );
  }
}
