import { NextRequest, NextResponse } from "next/server";
import { readData, writeData } from "@/lib/data-store";

type Submission = {
  id: string; name: string; email: string; company?: string;
  service?: string; budget?: string; message: string;
  created_at: string; status: "new" | "read" | "replied";
};

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json() as Partial<Submission>;
    const items = await readData<Submission[]>("submissions");
    const idx = items.findIndex((i) => i.id === id);
    if (idx === -1) return NextResponse.json({ error: "Not found." }, { status: 404 });
    items[idx] = { ...items[idx], ...body, id };
    await writeData("submissions", items);
    return NextResponse.json(items[idx]);
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const items = await readData<Submission[]>("submissions");
  const filtered = items.filter((i) => i.id !== id);
  if (filtered.length === items.length) return NextResponse.json({ error: "Not found." }, { status: 404 });
  await writeData("submissions", filtered);
  return NextResponse.json({ ok: true });
}
