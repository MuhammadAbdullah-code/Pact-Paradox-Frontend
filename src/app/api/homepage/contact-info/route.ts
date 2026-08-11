import { NextResponse } from "next/server";
import { readData } from "@/lib/data-store";

type ContactInfo = {
  email: string;
  phone: string;
  address: string;
  hours: string;
  website: string;
  social: Record<string, string>;
};
type HomepageData = { contact_info: ContactInfo };

const DEFAULT_CONTACT: ContactInfo = {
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
};

// GET /api/homepage/contact-info
// Alias for /api/site — backwards compatibility
export async function GET() {
  const stored = await readData<Partial<HomepageData>>("homepage");
  const contact: ContactInfo = { ...DEFAULT_CONTACT, ...(stored.contact_info ?? {}) };
  // Return in spec format with x/instagram/linkedin/facebook keys
  return NextResponse.json({
    email: contact.email,
    phone: contact.phone,
    address: contact.address,
    hours: contact.hours,
    website: contact.website,
    social: contact.social,
  });
}
