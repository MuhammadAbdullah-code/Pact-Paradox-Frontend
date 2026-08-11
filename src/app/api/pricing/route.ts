import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateId } from "@/lib/data-store";

type PricingPlan = {
  id: string;
  name: string;
  tagline: string;
  price: string;
  features: string[];
  cta: string;
  featured: boolean;
};

export async function GET() {
  const items = await readData<PricingPlan[]>("pricing");
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Partial<PricingPlan>;

    const errors: { loc: string[]; msg: string; type: string }[] = [];
    if (!body.name?.trim()) errors.push({ loc: ["body", "name"], msg: "Name is required.", type: "missing" });
    if (!body.price?.trim()) errors.push({ loc: ["body", "price"], msg: "Price is required.", type: "missing" });
    if (errors.length > 0) return NextResponse.json({ detail: errors }, { status: 422 });

    const items = await readData<PricingPlan[]>("pricing");
    const id = generateId();
    items.push({
      id,
      name: body.name!.trim(),
      tagline: body.tagline?.trim() ?? "",
      price: body.price!.trim(),
      features: body.features ?? [],
      cta: body.cta?.trim() ?? "Get started",
      featured: body.featured ?? false,
    });
    await writeData("pricing", items);

    return NextResponse.json({ success: true, message: "Pricing plan created.", id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { detail: [{ loc: ["body"], msg: "Invalid request body.", type: "parse_error" }] },
      { status: 422 },
    );
  }
}
