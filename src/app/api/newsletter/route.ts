import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateId } from "@/lib/data-store";

type Subscriber = {
  id: string;
  email: string;
  subscribed_at: string;
  status: "active" | "unsubscribed";
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as { email?: string };
    const email = body.email?.trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        [{ msg: "Enter a valid email address.", loc: ["body", "email"] }],
        { status: 422 },
      );
    }
    const subscribers = await readData<Subscriber[]>("subscribers");
    const existing = subscribers.find((s) => s.email === email);
    if (existing) {
      if (existing.status === "active") {
        return NextResponse.json({ message: "You're already subscribed." });
      }
      existing.status = "active";
      await writeData("subscribers", subscribers);
      return NextResponse.json({ message: "Welcome back — you're re-subscribed." });
    }
    subscribers.push({ id: generateId(), email, subscribed_at: new Date().toISOString(), status: "active" });
    await writeData("subscribers", subscribers);
    return NextResponse.json({ message: "You're subscribed — welcome aboard." });
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }
}
