import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateId } from "@/lib/data-store";

type Value = { id: string; title: string; description: string };

const DEFAULTS: Value[] = [
  { id: "v1", title: "Senior people, always", description: "The strategists who pitch you are the ones who run the work. No junior handoff, ever." },
  { id: "v2", title: "Flat fees, no spend cut", description: "We never take a percentage of media. The incentive stays pointed at your profit." },
  { id: "v3", title: "Forecasts, not promises", description: "Every plan ships with a model showing expected range, timeline and assumptions." },
  { id: "v4", title: "You own everything", description: "Accounts, creative, documentation and data warehouses are yours from day one." },
];

export async function GET() {
  const stored = await readData<Value[]>("values");
  return NextResponse.json(stored.length > 0 ? stored : DEFAULTS);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Partial<Value>;
    if (!body.title) return NextResponse.json({ error: "Title is required." }, { status: 400 });
    const items = await readData<Value[]>("values");
    const item: Value = { id: generateId(), title: body.title, description: body.description ?? "" };
    items.push(item);
    await writeData("values", items);
    return NextResponse.json(item, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
