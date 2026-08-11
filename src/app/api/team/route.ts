import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateId } from "@/lib/data-store";

type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedin: string;
};

export async function GET() {
  const items = await readData<TeamMember[]>("team");
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Partial<TeamMember>;

    const errors: { loc: string[]; msg: string; type: string }[] = [];
    if (!body.name?.trim()) errors.push({ loc: ["body", "name"], msg: "Name is required.", type: "missing" });
    if (!body.role?.trim()) errors.push({ loc: ["body", "role"], msg: "Role is required.", type: "missing" });
    if (errors.length > 0) return NextResponse.json({ detail: errors }, { status: 422 });

    const items = await readData<TeamMember[]>("team");
    const id = generateId();
    const item: TeamMember = {
      id,
      name: body.name!.trim(),
      role: body.role!.trim(),
      bio: body.bio ?? "",
      avatar: body.avatar ?? "",
      linkedin: body.linkedin ?? "",
    };
    items.push(item);
    await writeData("team", items);

    return NextResponse.json({ success: true, message: "Team member added.", id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { detail: [{ loc: ["body"], msg: "Invalid request body.", type: "parse_error" }] },
      { status: 422 },
    );
  }
}
