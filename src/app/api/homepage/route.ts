import { NextRequest, NextResponse } from "next/server";
import { readData, writeData, generateId } from "@/lib/data-store";

type ContactInfo = {
  email: string;
  phone: string;
  address: string;
  hours: string;
  website: string;
  social: Record<string, string>;
};

type HomepageData = {
  awards: string[];
  certifications: string[];
  clients: string[];
  industries: string[];
  process: string[];
  stats: string[];
  contact_info: ContactInfo;
};

// PUT body from spec — flat top-level fields for contact info
type HomepagePutBody = {
  awards?: string[];
  certifications?: string[];
  clients?: string[];
  industries?: string[];
  process?: string[];
  stats?: string[];
  // Contact fields at top level (spec) OR nested (admin panel) — handle both
  email?: string;
  phone?: string;
  address?: string;
  hours?: string;
  website?: string;
  social?: Record<string, string>;
  // Also accept nested for backwards compat with admin settings page
  contact_info?: Partial<ContactInfo>;
};

const DEFAULT: HomepageData = {
  awards: [],
  certifications: [],
  clients: ["NORTHWIND", "Lumen&Co", "VERTEX", "Halcyon", "ORBIT PAY", "Saffron", "MERIDIAN", "Kite Labs"],
  industries: [],
  process: [],
  stats: [],
  contact_info: {
    email: "hello@pactparadox.com",
    phone: "+1 (415) 555-0148",
    address: "Suite 1400, 88 Market Row, San Francisco, CA",
    hours: "Mon – Fri · 9:00 – 18:00 PT",
    website: "https://pactparadox.com",
    social: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
      twitter: "https://x.com",
      youtube: "https://youtube.com",
    },
  },
};

export async function GET() {
  const stored = await readData<Partial<HomepageData>>("homepage");
  const data: HomepageData = {
    ...DEFAULT,
    ...stored,
    contact_info: { ...DEFAULT.contact_info, ...(stored.contact_info ?? {}) },
  };
  return NextResponse.json(data);
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json() as HomepagePutBody;
    const current = await readData<Partial<HomepageData>>("homepage");

    // Build updated contact_info — accept flat fields (spec) or nested (admin panel)
    const currentContact = current.contact_info ?? DEFAULT.contact_info;
    const nestedContact = body.contact_info ?? {};
    const updatedContact: ContactInfo = {
      email: body.email ?? nestedContact.email ?? currentContact.email ?? DEFAULT.contact_info.email,
      phone: body.phone ?? nestedContact.phone ?? currentContact.phone ?? DEFAULT.contact_info.phone,
      address: body.address ?? nestedContact.address ?? currentContact.address ?? DEFAULT.contact_info.address,
      hours: body.hours ?? nestedContact.hours ?? currentContact.hours ?? DEFAULT.contact_info.hours,
      website: body.website ?? nestedContact.website ?? currentContact.website ?? DEFAULT.contact_info.website,
      social: body.social ?? nestedContact.social ?? currentContact.social ?? DEFAULT.contact_info.social,
    };

    const updated: HomepageData = {
      awards: body.awards ?? current.awards ?? DEFAULT.awards,
      certifications: body.certifications ?? current.certifications ?? DEFAULT.certifications,
      clients: body.clients ?? current.clients ?? DEFAULT.clients,
      industries: body.industries ?? current.industries ?? DEFAULT.industries,
      process: body.process ?? current.process ?? DEFAULT.process,
      stats: body.stats ?? current.stats ?? DEFAULT.stats,
      contact_info: updatedContact,
    };

    await writeData("homepage", updated);
    return NextResponse.json({ success: true, message: "Homepage updated.", id: generateId() });
  } catch {
    return NextResponse.json(
      { detail: [{ loc: ["body"], msg: "Invalid request body.", type: "parse_error" }] },
      { status: 422 },
    );
  }
}
