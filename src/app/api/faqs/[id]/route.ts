import { NextRequest, NextResponse } from "next/server";
import { readData, writeData } from "@/lib/data-store";

type Faq = { id: string; q: string; a: string };

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const items = await readData<Faq[]>("faqs");
  const item = items.find((f) => f.id === id);
  if (!item) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "faq_id"], msg: "FAQ not found.", type: "not_found" }] },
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
    const body = await req.json() as Partial<Faq>;
    const items = await readData<Faq[]>("faqs");
    const idx = items.findIndex((f) => f.id === id);
    if (idx === -1) {
      return NextResponse.json(
        { detail: [{ loc: ["path", "faq_id"], msg: "FAQ not found.", type: "not_found" }] },
        { status: 422 },
      );
    }
    items[idx] = { ...items[idx], ...body, id };
    await writeData("faqs", items);
    return NextResponse.json({ success: true, message: "FAQ updated.", id });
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
  const items = await readData<Faq[]>("faqs");
  const target = items.find((f) => f.id === id);
  if (!target) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "faq_id"], msg: "FAQ not found.", type: "not_found" }] },
      { status: 422 },
    );
  }
  await writeData("faqs", items.filter((f) => f.id !== id));
  return NextResponse.json({ success: true, message: "FAQ deleted.", id });
}
