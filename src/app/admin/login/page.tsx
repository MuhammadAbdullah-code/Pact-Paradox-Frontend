"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // Use form-urlencoded to match the OAuth2 spec
      const body = new URLSearchParams();
      body.append("username", username);
      body.append("password", password);
      body.append("grant_type", "password");

      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      const json = await res.json();
      if (!res.ok) {
        const msg = json.detail?.[0]?.msg ?? json.detail ?? "Login failed.";
        setError(typeof msg === "string" ? msg : "Invalid credentials.");
      } else {
        // Store JWT in sessionStorage for API calls from client components
        if (json.access_token) {
          sessionStorage.setItem("pp_admin_token", json.access_token);
        }
        router.replace("/admin");
      }
    } catch {
      setError("Unable to reach server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[oklch(0.12_0.008_285)] to-[oklch(0.18_0.012_20)] p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[oklch(0.58_0.235_22)] to-[oklch(0.75_0.18_52)] shadow-lg">
            <Image src="/favicon.png" alt="Pact Paradox" width={36} height={36} className="h-9 w-9 object-contain" />
          </div>
          <div className="text-center">
            <h1 className="font-display text-xl font-bold text-white">Pact Paradox</h1>
            <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Admin Panel</p>
          </div>
        </div>

        {/* Card */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md"
        >
          <h2 className="font-display text-lg font-bold text-white">Sign in</h2>
          <p className="mt-1 text-sm text-white/50">Enter your admin credentials to continue.</p>

          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="username" className="block text-xs font-semibold uppercase tracking-wider text-white/60">
                Username or Email
              </label>
              <input
                id="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/15 bg-white/8 px-4 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[oklch(0.634_0.235_27.5)] focus:ring-2 focus:ring-[oklch(0.634_0.235_27.5)]/20"
                placeholder="admin"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wider text-white/60">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 h-11 w-full rounded-xl border border-white/15 bg-white/8 px-4 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-[oklch(0.634_0.235_27.5)] focus:ring-2 focus:ring-[oklch(0.634_0.235_27.5)]/20"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && (
            <p className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 h-11 w-full rounded-xl bg-gradient-to-r from-[oklch(0.58_0.235_22)] to-[oklch(0.66_0.24_32)] font-semibold text-white shadow-lg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-white/25">
          Pact Paradox Admin · Restricted access
        </p>
      </div>
    </div>
  );
}
