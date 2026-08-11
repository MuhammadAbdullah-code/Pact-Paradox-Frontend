import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateId } from "@/lib/data-store";

type Faq = { id: string; q: string; a: string };

export async function GET() {
  const items = await readData<Faq[]>("faqs");
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Partial<Faq>;

    const errors: { loc: string[]; msg: string; type: string }[] = [];
    if (!body.q?.trim()) errors.push({ loc: ["body", "q"], msg: "Question is required.", type: "missing" });
    if (!body.a?.trim()) errors.push({ loc: ["body", "a"], msg: "Answer is required.", type: "missing" });
    if (errors.length > 0) return NextResponse.json({ detail: errors }, { status: 422 });

    const items = await readData<Faq[]>("faqs");
    const id = generateId();
    items.push({ id, q: body.q!.trim(), a: body.a!.trim() });
    await writeData("faqs", items);

    return NextResponse.json({ success: true, message: "FAQ created.", id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { detail: [{ loc: ["body"], msg: "Invalid request body.", type: "parse_error" }] },
      { status: 422 },
    );
  }
}
