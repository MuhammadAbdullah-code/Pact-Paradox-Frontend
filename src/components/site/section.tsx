import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Reveal } from "./motion";

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em]",
        tone === "dark"
          ? "border-primary/20 bg-accent text-accent-foreground"
          : "border-white/20 bg-white/10 text-white/80",
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  tone = "dark",
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <h2
        className={cn(
          "mt-5 text-balance text-3xl font-bold leading-[1.08] sm:text-4xl lg:text-[3.1rem]",
          tone === "light" ? "text-white" : "text-foreground",
        )}
      >
        {title}
      </h2>
      {lead ? (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", tone === "light" ? "text-white/70" : "text-muted-foreground")}>
          {lead}
        </p>
      ) : null}
    </Reveal>
  );
}

export function Section({
  children,
  className,
  tone = "default",
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "surface" | "ink";
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-20 sm:py-24 lg:py-28",
        tone === "surface" && "bg-surface",
        tone === "ink" && "bg-gradient-ink text-white",
        className,
      )}
    >
      <div className="container-x">{children}</div>
    </section>
  );
}
