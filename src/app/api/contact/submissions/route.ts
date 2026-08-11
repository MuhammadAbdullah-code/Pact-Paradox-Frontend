import { NextResponse } from "next/server";
import { readData } from "@/lib/data-store";

type Submission = {
  id: string; name: string; email: string; company?: string;
  service?: string; budget?: string; message: string;
  created_at: string; status: "new" | "read" | "replied";
};

export async function GET() {
  const items = await readData<Submission[]>("submissions");
  // Return newest first
  return NextResponse.json([...items].reverse());
}
