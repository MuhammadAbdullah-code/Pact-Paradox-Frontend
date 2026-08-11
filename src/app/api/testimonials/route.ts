import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateId } from "@/lib/data-store";

type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
};

export async function GET() {
  const items = await readData<Testimonial[]>("testimonials");
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Partial<Testimonial>;

    const errors: { loc: string[]; msg: string; type: string }[] = [];
    if (!body.name?.trim()) errors.push({ loc: ["body", "name"], msg: "Name is required.", type: "missing" });
    if (!body.text?.trim()) errors.push({ loc: ["body", "text"], msg: "Text is required.", type: "missing" });
    if (errors.length > 0) return NextResponse.json({ detail: errors }, { status: 422 });

    const items = await readData<Testimonial[]>("testimonials");
    const id = generateId();
    items.push({
      id,
      name: body.name!.trim(),
      role: body.role?.trim() ?? "",
      company: body.company?.trim() ?? "",
      text: body.text!.trim(),
    });
    await writeData("testimonials", items);

    return NextResponse.json({ success: true, message: "Testimonial created.", id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { detail: [{ loc: ["body"], msg: "Invalid request body.", type: "parse_error" }] },
      { status: 422 },
    );
  }
}
