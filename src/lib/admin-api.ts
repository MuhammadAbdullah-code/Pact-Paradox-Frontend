/**
 * Admin API helpers — all calls go to relative Next.js API routes.
 * Works in both browser (relative URLs) and server (not used server-side).
 */

async function adminFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(path, {
    ...options,
    cache: "no-store",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`API ${res.status}: ${text || path}`);
  }
  return res.json() as Promise<T>;
}

// ─── Generic CRUD helpers ────────────────────────────────────────────────────

export const adminApi = {
  list: <T>(path: string) => adminFetch<T>(path),
  get: <T>(path: string) => adminFetch<T>(path),
  create: <T>(path: string, body: unknown) =>
    adminFetch<T>(path, { method: "POST", body: JSON.stringify(body) }),
  update: <T>(path: string, body: unknown) =>
    adminFetch<T>(path, { method: "PUT", body: JSON.stringify(body) }),
  remove: (path: string) => adminFetch(path, { method: "DELETE" }),
};

// ─── Dashboard summary ───────────────────────────────────────────────────────

export type DashboardCounts = {
  services: number;
  posts: number;
  projects: number;
  caseStudies: number;
  testimonials: number;
  faqs: number;
  team: number;
  pricingPlans: number;
};

export async function getDashboardCounts(): Promise<DashboardCounts> {
  const [services, posts, projects, caseStudies, testimonials, faqs, team, pricing] =
    await Promise.allSettled([
      adminFetch<unknown[]>("/api/services"),
      adminFetch<unknown[]>("/api/blog"),
      adminFetch<unknown[]>("/api/portfolio"),
      adminFetch<unknown[]>("/api/case-studies"),
      adminFetch<unknown[]>("/api/testimonials"),
      adminFetch<unknown[]>("/api/faqs"),
      adminFetch<unknown[]>("/api/team"),
      adminFetch<unknown[]>("/api/pricing"),
    ]);

  const count = (r: PromiseSettledResult<unknown[]>) =>
    r.status === "fulfilled" ? r.value.length : 0;

  return {
    services: count(services),
    posts: count(posts),
    projects: count(projects),
    caseStudies: count(caseStudies),
    testimonials: count(testimonials),
    faqs: count(faqs),
    team: count(team),
    pricingPlans: count(pricing),
  };
}
