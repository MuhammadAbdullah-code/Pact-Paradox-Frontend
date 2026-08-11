"use client";

import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import {
  AdminPageHeader, FormField, inputCls, textareaCls,
  SaveButton, AdminAlert, TagsInput,
} from "@/components/admin/admin-ui";

type ContactInfo = {
  email: string;
  phone: string;
  address: string;
  hours: string;
  website: string;
  social: Record<string, string>;
};

type HomepageData = {
  awards: string[];
  certifications: string[];
  clients: string[];
  industries: string[];
  process: string[];
  stats: string[];
  contact_info: ContactInfo;
};

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

const defaultData: HomepageData = {
  awards: [], certifications: [], clients: [], industries: [], process: [], stats: [],
  contact_info: { email: "", phone: "", address: "", hours: "", website: "", social: {} },
};

type Tab = "contact" | "social" | "clients" | "stats" | "process";

export default function SettingsAdmin() {
  const [data, setData] = useState<HomepageData>(defaultData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("contact");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/homepage", { cache: "no-store" });
      if (!res.ok) throw new Error(`${res.status}`);
      setData(await res.json());
    } catch { setError("Could not load site settings from the API."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault(); setSaving(true);
    try {
      const res = await fetch("/api/homepage", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success("Settings saved.");
    } catch { toast.error("Save failed."); }
    finally { setSaving(false); }
  }

  const setContact = (k: keyof ContactInfo, v: string) =>
    setData((d) => ({ ...d, contact_info: { ...d.contact_info, [k]: v } }));

  const setSocial = (platform: string, url: string) =>
    setData((d) => ({ ...d, contact_info: { ...d.contact_info, social: { ...d.contact_info.social, [platform]: url } } }));

  const tabs: { key: Tab; label: string }[] = [
    { key: "contact", label: "Contact info" },
    { key: "social", label: "Social links" },
    { key: "clients", label: "Clients & awards" },
    { key: "stats", label: "Stats" },
    { key: "process", label: "Process & industries" },
  ];

  return (
    <>
      <AdminPageHeader title="Site Settings" description="Global contact info, social links, clients and homepage data" />
      {error && <div className="mb-6"><AdminAlert type="error" message={error} /></div>}

      {/* Tabs */}
      <div className="mb-6 flex gap-1 rounded-xl border border-white/8 bg-white/4 p-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-colors ${tab === t.key ? "bg-white/12 text-white" : "text-white/40 hover:text-white/70"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        {/* Contact info */}
        {tab === "contact" && (
          <div className="space-y-4 rounded-2xl border border-white/8 bg-white/4 p-6">
            <h2 className="font-display font-bold text-white">Contact information</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Email">
                <input type="email" className={inputCls} value={data.contact_info.email} onChange={(e) => setContact("email", e.target.value)} />
              </FormField>
              <FormField label="Phone">
                <input className={inputCls} value={data.contact_info.phone} onChange={(e) => setContact("phone", e.target.value)} />
              </FormField>
            </div>
            <FormField label="Address">
              <input className={inputCls} value={data.contact_info.address} onChange={(e) => setContact("address", e.target.value)} />
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Business hours">
                <input className={inputCls} value={data.contact_info.hours} onChange={(e) => setContact("hours", e.target.value)} />
              </FormField>
              <FormField label="Website URL">
                <input type="url" className={inputCls} value={data.contact_info.website} onChange={(e) => setContact("website", e.target.value)} />
              </FormField>
            </div>
          </div>
        )}

        {/* Social links */}
        {tab === "social" && (
          <div className="space-y-4 rounded-2xl border border-white/8 bg-white/4 p-6">
            <h2 className="font-display font-bold text-white">Social media links</h2>
            {["linkedin", "instagram", "twitter", "facebook", "youtube", "tiktok"].map((platform) => (
              <FormField key={platform} label={platform.charAt(0).toUpperCase() + platform.slice(1)}>
                <input type="url" className={inputCls} placeholder={`https://${platform}.com/...`}
                  value={data.contact_info.social?.[platform] ?? ""}
                  onChange={(e) => setSocial(platform, e.target.value)} />
              </FormField>
            ))}
          </div>
        )}

        {/* Clients & awards */}
        {tab === "clients" && (
          <div className="space-y-5 rounded-2xl border border-white/8 bg-white/4 p-6">
            <h2 className="font-display font-bold text-white">Clients, awards & certifications</h2>
            <FormField label="Client names" hint="Shown in the marquee strip on the homepage">
              <TagsInput value={data.clients} onChange={(v) => setData((d) => ({ ...d, clients: v }))} placeholder="Add client name..." />
            </FormField>
            <FormField label="Awards" hint="Press Enter or comma to add">
              <TagsInput value={data.awards} onChange={(v) => setData((d) => ({ ...d, awards: v }))} placeholder="Add award..." />
            </FormField>
            <FormField label="Certifications">
              <TagsInput value={data.certifications} onChange={(v) => setData((d) => ({ ...d, certifications: v }))} placeholder="Add certification..." />
            </FormField>
          </div>
        )}

        {/* Stats */}
        {tab === "stats" && (
          <div className="space-y-5 rounded-2xl border border-white/8 bg-white/4 p-6">
            <h2 className="font-display font-bold text-white">Homepage stats</h2>
            <p className="text-sm text-white/50">These appear in the stats strip on the homepage. Format: &ldquo;312% Average organic growth&rdquo;</p>
            <FormField label="Stats" hint="Press Enter or comma to add each stat">
              <TagsInput value={data.stats} onChange={(v) => setData((d) => ({ ...d, stats: v }))} placeholder="e.g. 312% Average organic growth" />
            </FormField>
            <FormField label="Industries served">
              <TagsInput value={data.industries} onChange={(v) => setData((d) => ({ ...d, industries: v }))} placeholder="Add industry..." />
            </FormField>
          </div>
        )}

        {/* Process */}
        {tab === "process" && (
          <div className="space-y-5 rounded-2xl border border-white/8 bg-white/4 p-6">
            <h2 className="font-display font-bold text-white">Our process</h2>
            <p className="text-sm text-white/50">Process steps shown on the homepage or About page.</p>
            <FormField label="Process steps" hint="Press Enter or comma to add each step">
              <TagsInput value={data.process} onChange={(v) => setData((d) => ({ ...d, process: v }))} placeholder="e.g. Discovery & Audit" />
            </FormField>
          </div>
        )}

        <div className="flex items-center justify-between">
          <p className="text-xs text-white/30">Changes are saved to the API and reflected on the live site.</p>
          <SaveButton loading={saving || loading} label="Save settings" />
        </div>
      </form>
    </>
  );
}
