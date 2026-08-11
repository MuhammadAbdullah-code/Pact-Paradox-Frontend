"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { ActionButton } from "./action";
import type { ServiceSummary } from "@/lib/api";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  company: z.string().trim().max(120).optional(),
  service: z.string().trim().max(120),
  budget: z.string().trim().max(60),
  message: z.string().trim().min(10, "Tell us a little more").max(1500),
});

const field =
  "h-12 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15";

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [services, setServices] = useState<ServiceSummary[]>([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/services`)
      .then((r) => r.json())
      .then((data: ServiceSummary[]) => setServices(data))
      .catch(() => {
        // silently fall back to empty — select will just show "Not sure yet"
      });
  }, []);

  return (
    <form
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = Object.fromEntries(new FormData(form).entries());

        const parsed = schema.safeParse(data);
        if (!parsed.success) {
          const next: Record<string, string> = {};
          parsed.error.issues.forEach((i) => {
            next[String(i.path[0])] = i.message;
          });
          setErrors(next);
          toast.error("Please check the highlighted fields.");
          return;
        }

        setErrors({});
        setSending(true);

        try {
          const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/contact`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(parsed.data),
            },
          );

          const json = await res.json();

          if (res.ok) {
            toast.success(
              json.message ??
                "Thanks — a strategist will reply within one business day.",
            );
            form.reset();
          } else if (res.status === 422) {
            const next: Record<string, string> = {};
            (json.detail ?? []).forEach(
              (issue: { loc: (string | number)[]; msg: string }) => {
                const f = String(issue.loc[issue.loc.length - 1]);
                next[f] = issue.msg.replace(/^Value error,\s*/i, "");
              },
            );
            setErrors(next);
            toast.error("Please check the highlighted fields.");
          } else {
            toast.error(json.message ?? "Something went wrong. Please try again.");
          }
        } catch {
          toast.error("Unable to reach the server. Please try again later.");
        } finally {
          setSending(false);
        }
      }}
      className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold">
            Full name
          </label>
          <input
            id="name"
            name="name"
            className={field}
            placeholder="Alex Morgan"
            maxLength={100}
          />
          {errors["name"] && (
            <p className="mt-1.5 text-xs text-destructive">{errors["name"]}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold">
            Work email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={field}
            placeholder="alex@company.com"
            maxLength={255}
          />
          {errors["email"] && (
            <p className="mt-1.5 text-xs text-destructive">{errors["email"]}</p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="mb-2 block text-sm font-semibold">
            Company
          </label>
          <input
            id="company"
            name="company"
            className={field}
            placeholder="Company name"
            maxLength={120}
          />
        </div>

        <div>
          <label htmlFor="budget" className="mb-2 block text-sm font-semibold">
            Monthly budget
          </label>
          <select id="budget" name="budget" className={field} defaultValue="5k-10k">
            <option value="under-5k">Under $5k</option>
            <option value="5k-10k">$5k – $10k</option>
            <option value="10k-25k">$10k – $25k</option>
            <option value="25k-50k">$25k – $50k</option>
            <option value="50k-plus">$50k+</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="service" className="mb-2 block text-sm font-semibold">
            What do you need help with?
          </label>
          <select
            id="service"
            name="service"
            className={field}
            defaultValue={services[0]?.slug ?? "not-sure"}
          >
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
            <option value="not-sure">Not sure yet</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-semibold">
            Tell us about the goal
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            maxLength={1500}
            placeholder="Where you are now, where you want to be, and by when."
            className="w-full rounded-xl border border-border bg-background p-4 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
          {errors["message"] && (
            <p className="mt-1.5 text-xs text-destructive">{errors["message"]}</p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <ActionButton type="submit" size="lg" disabled={sending}>
          {sending ? "Sending…" : "Request proposal"}
        </ActionButton>
        <p className="text-xs text-muted-foreground">
          No pitch decks. A reply from a strategist within one business day.
        </p>
      </div>
    </form>
  );
}
