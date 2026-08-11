"use client";

import { useState } from "react";
import { toast } from "sonner";

export function NewsletterForm() {
  const [submitting, setSubmitting] = useState(false);

  return (
    <form
      className="flex flex-col gap-3 sm:flex-row lg:flex-col"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const email = (new FormData(form).get("email") as string).trim();

        if (!email) return;

        setSubmitting(true);

        try {
          const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/newsletter`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email }),
            },
          );

          const json = await res.json();

          if (res.ok) {
            toast.success(json.message ?? "You're on the list.");
            form.reset();
          } else if (res.status === 422) {
            // FastAPI validation error
            const firstError = json.detail?.[0];
            toast.error(
              firstError
                ? firstError.msg.replace(/^Value error,\s*/i, "")
                : "Enter a valid email address.",
            );
          } else {
            toast.error(json.message ?? "Something went wrong. Please try again.");
          }
        } catch {
          toast.error("Unable to reach the server. Please try again later.");
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <input
        type="email"
        name="email"
        required
        aria-label="Email address"
        placeholder="you@company.com"
        className="h-14 w-full rounded-full border border-border bg-background px-6 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
      />
      <button
        type="submit"
        disabled={submitting}
        className="h-14 shrink-0 rounded-full bg-gradient-brand px-8 font-semibold text-primary-foreground shadow-brand transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? "Subscribing…" : "Subscribe"}
      </button>
    </form>
  );
}
