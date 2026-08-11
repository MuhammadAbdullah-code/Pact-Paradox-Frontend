import { NextResponse } from "next/server";
import { readData } from "@/lib/data-store";

type Subscriber = {
  id: string;
  email: string;
  status: string;
  subscribed_at: string;
  resubscribed_at?: string;
};

export async function GET() {
  const items = await readData<Subscriber[]>("subscribers");
  // Return newest first, ensure resubscribed_at field is present
  const normalised = [...items].reverse().map((s) => ({
    id: s.id,
    email: s.email,
    status: s.status,
    subscribed_at: s.subscribed_at,
    resubscribed_at: s.resubscribed_at ?? null,
  }));
  return NextResponse.json(normalised);
}
