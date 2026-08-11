import { NextRequest, NextResponse } from "next/server";
import { readData, writeData } from "@/lib/data-store";

type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedin: string;
};

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const items = await readData<TeamMember[]>("team");
  const item = items.find((m) => m.id === id);
  if (!item) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "member_id"], msg: "Team member not found.", type: "not_found" }] },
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
    const body = await req.json() as Partial<TeamMember>;
    const items = await readData<TeamMember[]>("team");
    const idx = items.findIndex((m) => m.id === id);
    if (idx === -1) {
      return NextResponse.json(
        { detail: [{ loc: ["path", "member_id"], msg: "Team member not found.", type: "not_found" }] },
        { status: 422 },
      );
    }
    items[idx] = { ...items[idx], ...body, id };
    await writeData("team", items);
    return NextResponse.json({ success: true, message: "Team member updated.", id });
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
  const items = await readData<TeamMember[]>("team");
  const target = items.find((m) => m.id === id);
  if (!target) {
    return NextResponse.json(
      { detail: [{ loc: ["path", "member_id"], msg: "Team member not found.", type: "not_found" }] },
      { status: 422 },
    );
  }
  await writeData("team", items.filter((m) => m.id !== id));
  return NextResponse.json({ success: true, message: "Team member deleted.", id });
}
