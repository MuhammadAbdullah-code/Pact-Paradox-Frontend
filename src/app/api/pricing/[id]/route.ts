import { NextRequest, NextResponse } from "next/server";
import { readData, writeData } from "@/lib/data-store";

type PricingPlan = {
  id: string;
  name: string;
  tagline: string;
  price: string;
  features: string[];
  cta: string;
  featured: boolean;
};

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const items = await readData<PricingPlan[]>("pricing");
  const item = items.find((p) => p.id === id);
  if (!item) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "plan_id"], msg: "Pricing plan not found.", type: "not_found" }] },
      { status: 422 },
    );
  }
  return NextResponse.json(item);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await req.json() as Partial<PricingPlan>;
    const items = await readData<PricingPlan[]>("pricing");
    const idx = items.findIndex((p) => p.id === id);
    if (idx === -1) {
      return NextResponse.json(
        { detail: [{ loc: ["path", "plan_id"], msg: "Pricing plan not found.", type: "not_found" }] },
        { status: 422 },
      );
    }
    items[idx] = { ...items[idx], ...body, id };
    await writeData("pricing", items);
    return NextResponse.json({ success: true, message: "Pricing plan updated.", id });
  } catch {
    return NextResponse.json(
      { detail: [{ loc: ["body"], msg: "Invalid request body.", type: "parse_error" }] },
      { status: 422 },
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const items = await readData<PricingPlan[]>("pricing");
  const target = items.find((p) => p.id === id);
  if (!target) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "plan_id"], msg: "Pricing plan not found.", type: "not_found" }] },
      { status: 422 },
    );
  }
  await writeData("pricing", items.filter((p) => p.id !== id));
  return NextResponse.json({ success: true, message: "Pricing plan deleted.", id });
}
