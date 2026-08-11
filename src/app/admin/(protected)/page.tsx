"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Briefcase, FileText, FolderOpen, BookOpen, Star, DollarSign, HelpCircle, Users, Mail, MessageSquare, Settings } from "lucide-react";
import { AdminPageHeader, StatCard } from "@/components/admin/admin-ui";
import type { DashboardCounts } from "@/lib/admin-api";

export default function AdminDashboard() {
  const [counts, setCounts] = useState<DashboardCounts>({
    services: 0,
    posts: 0,
    projects: 0,
    caseStudies: 0,
    testimonials: 0,
    faqs: 0,
    team: 0,
    pricingPlans: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [services, posts, projects, caseStudies, testimonials, faqs, team, pricing] =
          await Promise.allSettled([
            fetch("/api/services").then((r) => r.json()),
            fetch("/api/blog").then((r) => r.json()),
            fetch("/api/portfolio").then((r) => r.json()),
            fetch("/api/case-studies").then((r) => r.json()),
            fetch("/api/testimonials").then((r) => r.json()),
            fetch("/api/faqs").then((r) => r.json()),
            fetch("/api/team").then((r) => r.json()),
            fetch("/api/pricing").then((r) => r.json()),
          ]);

        const count = (r: PromiseSettledResult<unknown[]>) =>
          r.status === "fulfilled" ? r.value.length : 0;

        setCounts({
          services: count(services),
          posts: count(posts),
          projects: count(projects),
          caseStudies: count(caseStudies),
          testimonials: count(testimonials),
          faqs: count(faqs),
          team: count(team),
          pricingPlans: count(pricing),
        });
      } catch {
        // Silently fail, leave counts at 0
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const cards = [
    { label: "Services", value: counts.services, icon: Briefcase, href: "/admin/services", color: "primary" as const },
    { label: "Blog Posts", value: counts.posts, icon: FileText, href: "/admin/blog", color: "blue" as const },
    { label: "Portfolio", value: counts.projects, icon: FolderOpen, href: "/admin/portfolio", color: "green" as const },
    { label: "Case Studies", value: counts.caseStudies, icon: BookOpen, href: "/admin/case-studies", color: "purple" as const },
    { label: "Testimonials", value: counts.testimonials, icon: Star, href: "/admin/testimonials", color: "orange" as const },
    { label: "Pricing Plans", value: counts.pricingPlans, icon: DollarSign, href: "/admin/pricing", color: "primary" as const },
    { label: "FAQ", value: counts.faqs, icon: HelpCircle, href: "/admin/faq", color: "blue" as const },
    { label: "Team Members", value: counts.team, icon: Users, href: "/admin/team", color: "green" as const },
  ];

  const quick = [
    { label: "Site Settings", desc: "Contact info, social links, clients", icon: Settings, href: "/admin/settings" },
    { label: "Newsletter Subscribers", desc: "View and manage subscribers", icon: Mail, href: "/admin/subscribers" },
    { label: "Contact Enquiries", desc: "Messages from contact form", icon: MessageSquare, href: "/admin/enquiries" },
  ];

  return (
    <>
      <AdminPageHeader
        title="Dashboard"
        description="Overview of your website content and activity"
      />

      {/* Stats grid */}
      <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link key={card.label} href={card.href} className="block transition-transform hover:scale-[1.02]">
            <StatCard {...card} />
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="mb-4 font-display text-lg font-bold text-white">Quick actions</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quick.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-start gap-4 rounded-2xl border border-white/8 bg-white/4 p-5 transition-all hover:border-white/15 hover:bg-white/6"
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/8 text-white/40 transition-colors group-hover:bg-primary/15 group-hover:text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-white">{item.label}</p>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-white/30 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </div>
                <p className="mt-0.5 text-sm text-white/50">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Welcome card */}
      <div className="mt-8 rounded-2xl border border-white/8 bg-gradient-to-br from-[oklch(0.58_0.235_22)]/10 to-[oklch(0.66_0.24_32)]/10 p-6">
        <h3 className="font-display text-xl font-bold text-white">Welcome to Pact Paradox Admin</h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/60">
          Manage all your website content from here. Use the sidebar to navigate between sections.
          All changes will be reflected on the live website immediately after saving.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/admin/services"
            className="inline-flex h-9 items-center gap-2 rounded-xl bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
          >
            Manage Services <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/admin/settings"
            className="inline-flex h-9 items-center gap-2 rounded-xl border border-white/15 px-5 text-sm font-semibold text-white/70 transition-colors hover:bg-white/6"
          >
            Site Settings
          </Link>
        </div>
      </div>
    </>
  );
}
