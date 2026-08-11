"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60";

const variants = {
  primary: "bg-gradient-brand text-primary-foreground shadow-brand hover:-translate-y-0.5",
  ink: "bg-ink text-ink-foreground hover:-translate-y-0.5 hover:shadow-lift",
  outline: "border border-border bg-background/60 text-foreground backdrop-blur hover:border-primary hover:text-primary hover:-translate-y-0.5",
  ghostLight: "border border-white/25 bg-white/5 text-white backdrop-blur hover:bg-white/15 hover:-translate-y-0.5",
} as const;

const sizes = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-7 text-[0.95rem]",
  lg: "h-14 px-9 text-base",
} as const;

type Common = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  children: ReactNode;
};

const Shine = () => (
  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.35),transparent)] transition-transform duration-700 group-hover:translate-x-full" />
);

export function ActionLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Common & ComponentProps<typeof Link>) {
  return (
    <Link className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      <Shine />
      <span className="relative flex items-center gap-2">{children}</span>
    </Link>
  );
}

export function ActionAnchor({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Common & ComponentProps<"a">) {
  return (
    <a className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      <Shine />
      <span className="relative flex items-center gap-2">{children}</span>
    </a>
  );
}

export function ActionButton({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Common & ComponentProps<"button">) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...rest}>
      <Shine />
      <span className="relative flex items-center gap-2">{children}</span>
    </button>
  );
}
