"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  FolderOpen,
  BookOpen,
  Star,
  DollarSign,
  HelpCircle,
  Users,
  Settings,
  Mail,
  MessageSquare,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard, exact: true },
  { label: "Services", href: "/admin/services", icon: Briefcase },
  { label: "Blog Posts", href: "/admin/blog", icon: FileText },
  { label: "Portfolio", href: "/admin/portfolio", icon: FolderOpen },
  { label: "Case Studies", href: "/admin/case-studies", icon: BookOpen },
  { label: "Testimonials", href: "/admin/testimonials", icon: Star },
  { label: "Pricing Plans", href: "/admin/pricing", icon: DollarSign },
  { label: "FAQ", href: "/admin/faq", icon: HelpCircle },
  { label: "Team", href: "/admin/team", icon: Users },
  { label: "Subscribers", href: "/admin/subscribers", icon: Mail },
  { label: "Enquiries", href: "/admin/enquiries", icon: MessageSquare },
  { label: "Pixels", href: "/admin/pixels", icon: Zap },
  { label: "Site Settings", href: "/admin/settings", icon: Settings },
];

function NavItem({
  href,
  icon: Icon,
  label,
  exact,
  onClick,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
  exact?: boolean;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const active = exact ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
        active
          ? "bg-primary/15 text-primary"
          : "text-white/60 hover:bg-white/6 hover:text-white",
      )}
    >
      <Icon className={cn("h-4 w-4 shrink-0", active ? "text-primary" : "text-white/40 group-hover:text-white/70")} />
      {label}
      {active && <ChevronRight className="ml-auto h-3.5 w-3.5 text-primary/60" />}
    </Link>
  );
}

function SidebarContent({ onClose }: { onClose?: () => void }) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    sessionStorage.removeItem("pp_admin_token");
    router.replace("/admin/login");
  }

  return (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center gap-3 border-b border-white/8 px-5 py-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.58_0.235_22)] to-[oklch(0.66_0.24_32)]">
          <Image src="/favicon.png" alt="PP" width={24} height={24} className="h-6 w-6 object-contain" />
        </div>
        <div>
          <p className="text-sm font-bold text-white">Pact Paradox</p>
          <p className="text-[0.65rem] font-semibold uppercase tracking-widest text-white/35">Admin</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-auto grid h-7 w-7 place-items-center rounded-lg text-white/40 hover:bg-white/8 hover:text-white lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <p className="mb-2 px-3 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white/25">Content</p>
        <div className="space-y-0.5">
          {NAV.slice(0, 9).map((item) => (
            <NavItem key={item.href} {...item} onClick={onClose} />
          ))}
        </div>
        <p className="mb-2 mt-5 px-3 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white/25">Inbound</p>
        <div className="space-y-0.5">
          {NAV.slice(9, 11).map((item) => (
            <NavItem key={item.href} {...item} onClick={onClose} />
          ))}
        </div>
        <p className="mb-2 mt-5 px-3 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white/25">Config</p>
        <div className="space-y-0.5">
          {NAV.slice(11).map((item) => (
            <NavItem key={item.href} {...item} onClick={onClose} />
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="border-t border-white/8 p-3">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/50 transition-colors hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </div>
  );
}

export function AdminSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="fixed left-4 top-4 z-50 grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-[oklch(0.16_0.008_285)] text-white shadow-lg lg:hidden"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 border-r border-white/8 bg-[oklch(0.13_0.006_285)] transition-transform duration-300 lg:hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <SidebarContent onClose={() => setMobileOpen(false)} />
      </aside>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-white/8 bg-[oklch(0.13_0.006_285)] lg:block">
        <SidebarContent />
      </aside>
    </>
  );
}
