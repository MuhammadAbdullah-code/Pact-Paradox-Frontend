import { NextRequest, NextResponse } from "next/server";
import { readData, writeData } from "@/lib/data-store";

type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
};

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const items = await readData<Testimonial[]>("testimonials");
  const item = items.find((t) => t.id === id);
  if (!item) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "testimonial_id"], msg: "Testimonial not found.", type: "not_found" }] },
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
    const body = await req.json() as Partial<Testimonial>;
    const items = await readData<Testimonial[]>("testimonials");
    const idx = items.findIndex((t) => t.id === id);
    if (idx === -1) {
      return NextResponse.json(
        { detail: [{ loc: ["path", "testimonial_id"], msg: "Testimonial not found.", type: "not_found" }] },
        { status: 422 },
      );
    }
    // Partial update — only overwrite supplied fields
    items[idx] = { ...items[idx], ...body, id };
    await writeData("testimonials", items);
    return NextResponse.json({ success: true, message: "Testimonial updated.", id });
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
  const items = await readData<Testimonial[]>("testimonials");
  const target = items.find((t) => t.id === id);
  if (!target) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "testimonial_id"], msg: "Testimonial not found.", type: "not_found" }] },
      { status: 422 },
    );
  }
  await writeData("testimonials", items.filter((t) => t.id !== id));
  return NextResponse.json({ success: true, message: "Testimonial deleted.", id });
}
