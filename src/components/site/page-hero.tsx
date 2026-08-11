"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Eyebrow } from "./section";
import { Reveal } from "./motion";
import { ActionLink } from "./action";
import { imgSrc } from "@/lib/img";
import bannerAboutData from "@/assets/banner-about.jpg";
import bannerServicesData from "@/assets/banner-services.jpg";
import bannerPortfolioData from "@/assets/banner-portfolio.jpg";
import bannerBlogData from "@/assets/banner-blog.jpg";
import bannerContactData from "@/assets/banner-contact.jpg";
import bannerHomeData from "@/assets/hero-slide-1.jpg";

const bannerBySegment: Record<string, string> = {
  about: imgSrc(bannerAboutData),
  services: imgSrc(bannerServicesData),
  pricing: imgSrc(bannerServicesData),
  faq: imgSrc(bannerServicesData),
  portfolio: imgSrc(bannerPortfolioData),
  "case-studies": imgSrc(bannerPortfolioData),
  testimonials: imgSrc(bannerAboutData),
  blog: imgSrc(bannerBlogData),
  contact: imgSrc(bannerContactData),
  privacy: imgSrc(bannerContactData),
  terms: imgSrc(bannerContactData),
  cookies: imgSrc(bannerContactData),
};
const bannerHome = imgSrc(bannerHomeData);

export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumb,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  breadcrumb?: { label: string; to: string }[];
  image?: string;
  children?: ReactNode;
}) {
  const pathname = usePathname();
  const segment = pathname.split("/").filter(Boolean)[0] ?? "";
  const background = image ?? bannerBySegment[segment] ?? bannerHome;

  return (
    <section className="relative isolate overflow-hidden bg-ink pb-20 pt-36 text-white sm:pb-24 sm:pt-40">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={background} alt="" width={1920} height={900} className="banner-zoom h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.11_0.004_285/0.72)] via-[oklch(0.13_0.004_285/0.6)] to-[oklch(0.11_0.004_285/0.88)]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_15%_15%,oklch(0.11_0.004_285/0.55),oklch(0.11_0.004_285/0.15))]" />
      </div>
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-[0.12]" />
      <div className="pointer-events-none absolute -left-24 top-0 h-[26rem] w-[26rem] rounded-full bg-primary/25 blur-[110px] aurora" />
      <div className="pointer-events-none absolute -right-20 bottom-[-8rem] h-[22rem] w-[22rem] rounded-full bg-primary/15 blur-[120px] float-slow" />
      <div className="container-x relative">
        {breadcrumb ? (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/50">
            {breadcrumb.map((c, i) => (
              <span key={c.to} className="flex items-center gap-2">
                {i > 0 ? <span aria-hidden="true">/</span> : null}
                <Link href={c.to} className="transition-colors hover:text-primary">
                  {c.label}
                </Link>
              </span>
            ))}
          </nav>
        ) : null}
        <Reveal className="max-w-4xl">
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-[4.25rem]">{title}</h1>
          {lead ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{lead}</p> : null}
          {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
        </Reveal>
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Ready to see what your growth ceiling really is?",
  lead = "Book a free 30-minute strategy call. You will leave with three specific opportunities, whether we work together or not.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-ink py-20 text-white sm:py-24">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-[0.12]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[130px]" />
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-balance text-3xl font-bold leading-tight sm:text-4xl lg:text-[3rem]">{title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-white/70">{lead}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ActionLink href="/contact" size="lg">Schedule strategy call</ActionLink>
            <ActionLink href="/pricing" size="lg" variant="ghostLight">View pricing</ActionLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
