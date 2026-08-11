"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import type { Faq } from "@/lib/api";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  const [q, setQ] = useState("");
  const list = faqs.filter((f) =>
    (f.q + f.a).toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4">
        <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search questions"
          aria-label="Search questions"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>
      <div className="mt-8 space-y-3">
        {list.map((f) => (
          <details key={f.q} className="group rounded-2xl border border-border bg-card p-6">
            <summary className="flex cursor-pointer items-center justify-between gap-4 font-display font-bold marker:content-none">
              {f.q}
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-primary transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
          </details>
        ))}
        {list.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">
            No questions match &quot;{q}&quot;.
          </p>
        )}
      </div>
    </div>
  );
}
