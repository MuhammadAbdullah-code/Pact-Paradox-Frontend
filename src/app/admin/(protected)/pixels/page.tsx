"use client";

import { useEffect, useState, useCallback } from "react";
import { toast } from "sonner";
import {
  AdminPageHeader,
  FormField,
  inputCls,
  AdminAlert,
} from "@/components/admin/admin-ui";
import { Zap, Info } from "lucide-react";

type PixelEntry = {
  pixel_id: string;
  enabled: boolean;
};

type PixelsData = {
  meta: PixelEntry;
};

const defaultData: PixelsData = {
  meta: { pixel_id: "", enabled: false },
};

export default function PixelsAdmin() {
  const [data, setData] = useState<PixelsData>(defaultData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/pixels", { cache: "no-store" });
      if (!res.ok) throw new Error(`${res.status}`);
      setData(await res.json());
    } catch {
      setError("Could not load pixel settings.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const isActive = data.meta.enabled && data.meta.pixel_id.trim() !== "";

  return (
    <>
      <AdminPageHeader
        title="Tracking Pixels"
        description="Manage Meta Pixel (Facebook & Instagram) for ad tracking and conversion events"
      />

      {error && (
        <div className="mb-6">
          <AdminAlert type="error" message={error} />
        </div>
      )}

      {/* Meta Pixel card */}
      <div className="rounded-2xl border border-white/8 bg-white/4 p-6 space-y-6">
        {/* Header row */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#1877F2] to-[#0a5dc2] shadow-lg">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </div>
            <div>
              <h2 className="font-display font-bold text-white">Meta Pixel</h2>
              <p className="text-xs text-white/40">Facebook &amp; Instagram ads tracking</p>
            </div>
          </div>

          {/* Status badge */}
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
            isActive ? "bg-emerald-500/15 text-emerald-400" : "bg-white/10 text-white/40"
          }`}>
            <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-emerald-400" : "bg-white/30"}`} />
            {isActive ? "Active" : "Inactive"}
          </span>
        </div>

        {/* Pixel ID display */}
        <FormField
          label="Current Pixel ID"
          hint="Managed via Vercel environment variables"
        >
          <input
            className={inputCls + " opacity-70 cursor-not-allowed"}
            value={loading ? "Loading..." : (data.meta.pixel_id || "Not configured")}
            readOnly
          />
        </FormField>

        {/* Status banner */}
        <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
          isActive
            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
            : "border-white/10 bg-white/4 text-white/40"
        }`}>
          <Zap className={`h-4 w-4 shrink-0 ${isActive ? "text-emerald-400" : "text-white/25"}`} />
          {isActive
            ? `Pixel ${data.meta.pixel_id} is active and firing on every page load.`
            : "Pixel is not active. Set META_PIXEL_ID and META_PIXEL_ENABLED in Vercel environment variables."}
        </div>
      </div>

      {/* How to update instructions */}
      <div className="mt-6 rounded-2xl border border-white/8 bg-white/4 p-6 space-y-3">
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-blue-400 shrink-0" />
          <h3 className="font-display font-semibold text-white/70 text-sm">How to update your Pixel ID</h3>
        </div>
        <p className="text-sm text-white/40">Pixel settings are managed via Vercel environment variables for reliability. To change your pixel ID:</p>
        <ol className="list-decimal list-inside space-y-1.5 text-sm text-white/40">
          <li>Go to <span className="text-white/60">vercel.com</span> → your project → <span className="text-white/60">Settings → Environment Variables</span></li>
          <li>Set <span className="text-white/60 font-mono">META_PIXEL_ID</span> to your pixel ID (e.g. <span className="text-white/60 font-mono">1394167732812409</span>)</li>
          <li>Set <span className="text-white/60 font-mono">META_PIXEL_ENABLED</span> to <span className="text-white/60 font-mono">true</span> to enable or <span className="text-white/60 font-mono">false</span> to disable</li>
          <li>Click <span className="text-white/60">Save</span> then redeploy your project</li>
        </ol>
      </div>

      {/* How to find pixel ID */}
      <div className="mt-4 rounded-2xl border border-white/8 bg-white/4 p-6 space-y-3">
        <h3 className="font-display font-semibold text-white/70 text-sm">How to find your Pixel ID</h3>
        <ol className="list-decimal list-inside space-y-1.5 text-sm text-white/40">
          <li>Go to <span className="text-white/60">business.facebook.com</span> → Events Manager</li>
          <li>Select your pixel from the data sources list</li>
          <li>Click <span className="text-white/60">Settings</span> — the Pixel ID is at the top</li>
          <li>Copy the numeric ID and paste it in Vercel</li>
        </ol>
      </div>
    </>
  );
}
