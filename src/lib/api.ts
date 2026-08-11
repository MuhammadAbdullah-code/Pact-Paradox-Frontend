// Server Components run on Node where relative URLs don't work.
// We always use the absolute URL. In dev this is localhost:3000.
// In production set NEXT_PUBLIC_SITE_URL to your real domain.
const BASE =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  (typeof window === "undefined"
    ? "http://localhost:3000"
    : "");

// ─── Types ────────────────────────────────────────────────────────────────────

export type ServiceSummary = {
  slug: string;
  title: string;
  tagline: string;
  icon: string;
  category: string;
};

export type ServiceDetail = ServiceSummary & {
  description: string;
  features: string[];
  benefits: string[];
  process: string[];
  faq: { q: string; a: string }[];
};

export type PostSummary = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
};

export type PostDetail = PostSummary & {
  body: { heading: string; text: string }[];
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

async function get<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    cache: "no-store",
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  if (!res.ok) {
    throw new Error(`API error ${res.status} on ${path}`);
  }
  return res.json() as Promise<T>;
}

// ─── Services ─────────────────────────────────────────────────────────────────

export function getServices(): Promise<ServiceSummary[]> {
  return get<ServiceSummary[]>("/api/services");
}

export function getService(slug: string): Promise<ServiceDetail> {
  return get<ServiceDetail>(`/api/services/${slug}`);
}

// ─── Blog / Posts ─────────────────────────────────────────────────────────────

export function getBlogPosts(): Promise<PostSummary[]> {
  return get<PostSummary[]>("/api/blog");
}

export function getBlogPost(slug: string): Promise<PostDetail> {
  return get<PostDetail>(`/api/blog/${slug}`);
}

// ─── Portfolio / Projects ─────────────────────────────────────────────────────

export type ProjectSummary = {
  slug: string;
  title: string;
  client: string;
  year: number;
  category: string;
  summary: string;
  stats: string[];
  liveUrl: string;
};

export type ProjectDetail = ProjectSummary & {
  before: string;
  after: string;
};

export function getProjects(): Promise<ProjectSummary[]> {
  return get<ProjectSummary[]>("/api/portfolio");
}

export function getProject(slug: string): Promise<ProjectDetail> {
  return get<ProjectDetail>(`/api/portfolio/${slug}`);
}

// ─── Case Studies ─────────────────────────────────────────────────────────────

export type CaseStudySummary = {
  slug: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
  results: string[];
};

export type CaseStudyDetail = CaseStudySummary & {
  problem: string;
  strategy: string[];
  execution: string[];
  timeline: string[];
  growth: string[];
  outcome: string;
  quote: string;
};

export function getCaseStudies(): Promise<CaseStudySummary[]> {
  return get<CaseStudySummary[]>("/api/case-studies");
}

export function getCaseStudy(slug: string): Promise<CaseStudyDetail> {
  return get<CaseStudyDetail>(`/api/case-studies/${slug}`);
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  text: string;
};

export function getTestimonials(): Promise<Testimonial[]> {
  return get<Testimonial[]>("/api/testimonials");
}

// ─── FAQs ─────────────────────────────────────────────────────────────────────

export type Faq = {
  q: string;
  a: string;
};

export function getFaqs(): Promise<Faq[]> {
  return get<Faq[]>("/api/faqs");
}

// ─── Pricing ──────────────────────────────────────────────────────────────────

export type PricingPlan = {
  name: string;
  tagline: string;
  price: string;
  features: string[];
  cta: string;
  featured: boolean;
};

export function getPricingPlans(): Promise<PricingPlan[]> {
  return get<PricingPlan[]>("/api/pricing");
}

// ─── Homepage ─────────────────────────────────────────────────────────────────

export type ContactInfo = {
  email: string;
  phone: string;
  address: string;
  hours: string;
  website: string;
  social: Record<string, string>;
};

export type HomepageData = {
  awards: string[];
  certifications: string[];
  clients: string[];
  industries: string[];
  process: string[];
  stats: string[];
  contact_info: ContactInfo;
};

export function getHomepageData(): Promise<HomepageData> {
  return get<HomepageData>("/api/homepage");
}

export function getContactInfo(): Promise<ContactInfo> {
  return get<ContactInfo>("/api/homepage/contact-info");
}

// ─── Team ─────────────────────────────────────────────────────────────────────

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedin: string;
};

export function getTeam(): Promise<TeamMember[]> {
  return get<TeamMember[]>("/api/team");
}

// ─── Values ───────────────────────────────────────────────────────────────────

export type Value = {
  title: string;
  description: string;
};

export function getValues(): Promise<Value[]> {
  return get<Value[]>("/api/values");
}
