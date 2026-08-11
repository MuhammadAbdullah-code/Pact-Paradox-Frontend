"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/motion";
import type { ProjectSummary } from "@/lib/api";

const ALL = "All";

export function PortfolioList({ projects }: { projects: ProjectSummary[] }) {
  const categories = [ALL, ...Array.from(new Set(projects.map((p) => p.category)))];
  const [filter, setFilter] = useState(ALL);
  const list = filter === ALL ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
              filter === c
                ? "border-primary bg-gradient-brand text-primary-foreground"
                : "border-border bg-card hover:border-primary hover:text-primary"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <Reveal key={p.slug} delay={i * 60}>
            <Link
              href={`/portfolio/${p.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card hover-lift"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-ink p-7 text-white">
                <div className="absolute inset-0 grid-lines opacity-25" />
                <div className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-primary/30 blur-3xl transition-transform duration-700 group-hover:scale-125" />
                <div className="relative flex h-full flex-col justify-between">
                  <span className="w-fit rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em]">
                    {p.category}
                  </span>
                  <div>
                    <p className="font-display text-4xl font-bold text-gradient-brand">
                      {p.stats[0]}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  {p.client} · {p.year}
                </p>
                <h2 className="mt-3 font-display text-lg font-bold leading-snug">{p.title}</h2>
                <p className="mt-3 flex-1 text-sm text-muted-foreground">{p.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  View project{" "}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}
