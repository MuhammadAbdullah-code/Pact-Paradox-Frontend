"use client";

import { useEffect, useState, useCallback } from "react";
import { Briefcase } from "lucide-react";
import { toast } from "sonner";
import {
  AdminPageHeader, AdminTable, AdminTableRow, AdminTableCell,
  AddButton, EditButton, DeleteButton, ConfirmDeleteModal,
  AdminModal, FormField, inputCls, textareaCls, selectCls,
  SaveButton, EmptyState, TableSkeleton, Badge, TagsInput, AdminAlert,
} from "@/components/admin/admin-ui";

type Service = {
  slug: string;
  title: string;
  tagline: string;
  icon: string;
  category: string;
  description?: string;
  features?: string[];
  benefits?: string[];
  process?: string[];
};

const CATEGORIES = ["Performance", "Creative", "Build", "Growth Ops"];

function emptyService(): Omit<Service, "slug"> & { slug?: string } {
  return { title: "", tagline: "", icon: "Briefcase", category: CATEGORIES[0], description: "", features: [], benefits: [], process: [] };
}

export default function ServicesAdmin() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Service | null>(null);
  const [saving, setSaving] = useState(false);

  // Form state
  const [form, setForm] = useState<ReturnType<typeof emptyService>>(emptyService());

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/services", { cache: "no-store" });
      if (!res.ok) throw new Error(`${res.status}`);
      setServices(await res.json());
    } catch {
      setError("Could not load services.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function openCreate() {
    setEditing(null);
    setForm(emptyService());
    setFormOpen(true);
  }

  function openEdit(s: Service) {
    setEditing(s);
    setForm({ ...s, features: s.features ?? [], benefits: s.benefits ?? [], process: s.process ?? [] });
    setFormOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editing ? `/api/services/${editing.slug}` : "/api/services";
      const method = editing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        const msg = j.detail?.[0]?.msg ?? j.message ?? `Error ${res.status}`;
        throw new Error(msg);
      }
      toast.success(editing ? "Service updated." : "Service created.");
      setFormOpen(false);
      load();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      const res = await fetch(`/api/services/${deleteTarget.slug}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success("Service deleted.");
      setDeleteTarget(null);
      load();
    } catch {
      toast.error("Delete failed.");
    }
  }

  const set = (k: keyof typeof form, v: unknown) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <>
      <AdminPageHeader
        title="Services"
        description="Manage the services shown across the website"
        action={<AddButton onClick={openCreate} label="Add service" />}
      />

      {error && <AdminAlert type="error" message={error} />}

      <AdminTable headers={["Title", "Category", "Tagline", "Icon", "Actions"]}>
        {loading ? (
          <TableSkeleton rows={6} />
        ) : services.length === 0 ? null : (
          services.map((s) => (
            <AdminTableRow key={s.slug}>
              <AdminTableCell className="font-semibold text-white">{s.title}</AdminTableCell>
              <AdminTableCell><Badge>{s.category}</Badge></AdminTableCell>
              <AdminTableCell className="max-w-xs truncate text-white/50">{s.tagline}</AdminTableCell>
              <AdminTableCell className="text-white/40">{s.icon}</AdminTableCell>
              <AdminTableCell>
                <div className="flex gap-1">
                  <EditButton onClick={() => openEdit(s)} />
                  <DeleteButton onClick={() => setDeleteTarget(s)} />
                </div>
              </AdminTableCell>
            </AdminTableRow>
          ))
        )}
      </AdminTable>

      {!loading && services.length === 0 && (
        <EmptyState icon={Briefcase} title="No services yet" description="Add your first service to get started." action={<AddButton onClick={openCreate} label="Add service" />} />
      )}

      {/* Create / Edit modal */}
      <AdminModal open={formOpen} onClose={() => setFormOpen(false)} title={editing ? "Edit service" : "Add service"} size="xl">
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Title" required>
              <input className={inputCls} value={form.title} onChange={(e) => set("title", e.target.value)} required placeholder="e.g. SEO" />
            </FormField>
            <FormField label="Slug" hint="Auto-generated from title if left blank">
              <input className={inputCls} value={form.slug ?? ""} onChange={(e) => set("slug", e.target.value)} placeholder="e.g. seo" />
            </FormField>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Category" required>
              <select className={selectCls} value={form.category} onChange={(e) => set("category", e.target.value)}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </FormField>
            <FormField label="Icon name" hint="Lucide icon name, e.g. Search, Megaphone">
              <input className={inputCls} value={form.icon} onChange={(e) => set("icon", e.target.value)} placeholder="Briefcase" />
            </FormField>
          </div>
          <FormField label="Tagline" required>
            <input className={inputCls} value={form.tagline} onChange={(e) => set("tagline", e.target.value)} required placeholder="Short one-liner" />
          </FormField>
          <FormField label="Description">
            <textarea className={textareaCls} rows={4} value={form.description ?? ""} onChange={(e) => set("description", e.target.value)} placeholder="Full overview paragraph..." />
          </FormField>
          <FormField label="Features" hint="Press Enter or comma to add each feature">
            <TagsInput value={form.features ?? []} onChange={(v) => set("features", v)} placeholder="Add a feature..." />
          </FormField>
          <FormField label="Benefits" hint="Press Enter or comma to add each benefit">
            <TagsInput value={form.benefits ?? []} onChange={(v) => set("benefits", v)} placeholder="Add a benefit..." />
          </FormField>
          <FormField label="Process steps" hint="Press Enter or comma to add each step">
            <TagsInput value={form.process ?? []} onChange={(v) => set("process", v)} placeholder="Add a process step..." />
          </FormField>
          <div className="flex justify-end gap-3 border-t border-white/8 pt-4">
            <button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-white/10 px-5 py-2 text-sm font-semibold text-white/60 hover:bg-white/6">Cancel</button>
            <SaveButton loading={saving} label={editing ? "Save changes" : "Create service"} />
          </div>
        </form>
      </AdminModal>

      <ConfirmDeleteModal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} itemName={deleteTarget?.title ?? ""} />
    </>
  );
}
