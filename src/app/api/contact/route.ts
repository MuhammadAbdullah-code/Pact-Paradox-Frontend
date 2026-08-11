import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateId } from "@/lib/data-store";

type Submission = {
  id: string;
  name: string;
  email: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
  created_at: string;
  status: "new" | "read" | "replied";
};

const SERVICE_VALUES = ["seo","local-seo","technical-seo","google-ads","meta-ads","tiktok-ads","social-media-marketing","content-marketing","email-marketing","marketing-automation","brand-strategy","graphic-design","logo-design","ui-ux-design","website-design","website-development","landing-pages","shopify-development","wordpress-development","conversion-rate-optimization","analytics-reporting","other"];
const BUDGET_VALUES = ["under-1k","1k-5k","5k-10k","10k-25k","25k-plus","not-sure"];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as Partial<Submission>;

    // Validation
    const errors: { loc: string[]; msg: string; type: string }[] = [];
    if (!body.name?.trim()) errors.push({ loc: ["body", "name"], msg: "Name is required.", type: "missing" });
    if (!body.email?.trim()) errors.push({ loc: ["body", "email"], msg: "Email is required.", type: "missing" });
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) errors.push({ loc: ["body", "email"], msg: "Enter a valid email address.", type: "value_error" });
    if (!body.message?.trim()) errors.push({ loc: ["body", "message"], msg: "Message is required.", type: "missing" });
    if (body.service && !SERVICE_VALUES.includes(body.service)) errors.push({ loc: ["body", "service"], msg: `Invalid service value.`, type: "value_error" });
    if (body.budget && !BUDGET_VALUES.includes(body.budget)) errors.push({ loc: ["body", "budget"], msg: `Invalid budget value.`, type: "value_error" });

    if (errors.length > 0) {
      return NextResponse.json({ detail: errors }, { status: 422 });
    }

    const submissions = await readData<Submission[]>("submissions");
    const item: Submission = {
      id: generateId(),
      name: body.name!.trim(),
      email: body.email!.trim().toLowerCase(),
      company: body.company?.trim() ?? "",
      service: body.service ?? "",
      budget: body.budget ?? "",
      message: body.message!.trim(),
      created_at: new Date().toISOString(),
      status: "new",
    };
    submissions.push(item);
    await writeData("submissions", submissions);

    return NextResponse.json(
      { success: true, message: "Thanks — a strategist will reply within one business day." },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { detail: [{ loc: ["body"], msg: "Invalid request body.", type: "parse_error" }] },
      { status: 422 },
    );
  }
}
