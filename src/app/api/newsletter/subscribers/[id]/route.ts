import { NextRequest, NextResponse } from "next/server";
import { readData, writeData } from "@/lib/data-store";

type Subscriber = { id: string; email: string; subscribed_at: string; status: string };

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const items = await readData<Subscriber[]>("subscribers");
  const target = items.find((i) => i.id === id);
  if (!target) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "subscriber_id"], msg: "Subscriber not found.", type: "not_found" }] },
      { status: 422 },
    );
  }
  const filtered = items.filter((i) => i.id !== id);
  await writeData("subscribers", filtered);
  return NextResponse.json({ success: true, message: "Subscriber removed.", id });
}
