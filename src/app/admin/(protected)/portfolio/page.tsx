"use client";

import { useEffect, useState, useCallback } from "react";
import { FolderOpen } from "lucide-react";
import { toast } from "sonner";
import {
  AdminPageHeader, AdminTable, AdminTableRow, AdminTableCell,
  AddButton, EditButton, DeleteButton, ConfirmDeleteModal,
  AdminModal, FormField, inputCls, textareaCls, TagsInput,
  SaveButton, EmptyState, TableSkeleton, Badge, AdminAlert,
} from "@/components/admin/admin-ui";

type Project = {
  slug: string;
  title: string;
  client: string;
  year: number;
  category: string;
  summary: string;
  stats: string[];
  liveUrl: string;
  before?: string;
  after?: string;
};

function emptyProject(): Omit<Project, "slug"> & { slug?: string } {
  return { title: "", client: "", year: new Date().getFullYear(), category: "SEO", summary: "", stats: [], liveUrl: "", before: "", after: "" };
}

export default function PortfolioAdmin() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Project | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<ReturnType<typeof emptyProject>>(emptyProject());

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/portfolio", { cache: "no-store" });
      if (!res.ok) throw new Error(`${res.status}`);
      setProjects(await res.json());
    } catch {
      setError("Could not load portfolio.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function openCreate() {
    setEditing(null);
    setForm(emptyProject());
    setFormOpen(true);
  }

  function openEdit(p: Project) {
    setEditing(p);
    setForm({ ...p, stats: p.stats ?? [] });
    setFormOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editing ? `/api/portfolio/${editing.slug}` : "/api/portfolio";
      const method = editing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success(editing ? "Project updated." : "Project created.");
      setFormOpen(false);
      load();
    } catch {
      toast.error("Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      const res = await fetch(`/api/portfolio/${deleteTarget.slug}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success("Project deleted.");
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
        title="Portfolio"
        description="Showcase your work"
        action={<AddButton onClick={openCreate} label="Add project" />}
      />

      {error && <AdminAlert type="error" message={error} />}

      <AdminTable headers={["Title", "Client", "Category", "Year", "Actions"]}>
        {loading ? (
          <TableSkeleton rows={6} />
        ) : projects.length === 0 ? null : (
          projects.map((p) => (
            <AdminTableRow key={p.slug}>
              <AdminTableCell className="font-semibold text-white">{p.title}</AdminTableCell>
              <AdminTableCell className="text-white/60">{p.client}</AdminTableCell>
              <AdminTableCell><Badge>{p.category}</Badge></AdminTableCell>
              <AdminTableCell className="text-white/40">{p.year}</AdminTableCell>
              <AdminTableCell>
                <div className="flex gap-1">
                  <EditButton onClick={() => openEdit(p)} />
                  <DeleteButton onClick={() => setDeleteTarget(p)} />
                </div>
              </AdminTableCell>
            </AdminTableRow>
          ))
        )}
      </AdminTable>

      {!loading && projects.length === 0 && (
        <EmptyState icon={FolderOpen} title="No projects yet" action={<AddButton onClick={openCreate} label="Add project" />} />
      )}

      <AdminModal open={formOpen} onClose={() => setFormOpen(false)} title={editing ? "Edit project" : "Add project"} size="xl">
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Title" required>
              <input className={inputCls} value={form.title} onChange={(e) => set("title", e.target.value)} required />
            </FormField>
            <FormField label="Client" required>
              <input className={inputCls} value={form.client} onChange={(e) => set("client", e.target.value)} required />
            </FormField>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <FormField label="Slug">
              <input className={inputCls} value={form.slug ?? ""} onChange={(e) => set("slug", e.target.value)} />
            </FormField>
            <FormField label="Category">
              <input className={inputCls} value={form.category} onChange={(e) => set("category", e.target.value)} />
            </FormField>
            <FormField label="Year">
              <input type="number" className={inputCls} value={form.year} onChange={(e) => set("year", +e.target.value)} />
            </FormField>
          </div>
          <FormField label="Summary" required>
            <textarea className={textareaCls} rows={3} value={form.summary} onChange={(e) => set("summary", e.target.value)} required />
          </FormField>
          <FormField label="Stats" hint="Press Enter or comma to add stats">
            <TagsInput value={form.stats} onChange={(v) => set("stats", v)} placeholder="e.g. +412% organic sessions" />
          </FormField>
          <FormField label="Live URL">
            <input type="url" className={inputCls} value={form.liveUrl} onChange={(e) => set("liveUrl", e.target.value)} />
          </FormField>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Before">
              <textarea className={textareaCls} rows={2} value={form.before ?? ""} onChange={(e) => set("before", e.target.value)} />
            </FormField>
            <FormField label="After">
              <textarea className={textareaCls} rows={2} value={form.after ?? ""} onChange={(e) => set("after", e.target.value)} />
            </FormField>
          </div>
          <div className="flex justify-end gap-3 border-t border-white/8 pt-4">
            <button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-white/10 px-5 py-2 text-sm font-semibold text-white/60 hover:bg-white/6">Cancel</button>
            <SaveButton loading={saving} label={editing ? "Save changes" : "Create project"} />
          </div>
        </form>
      </AdminModal>

      <ConfirmDeleteModal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} itemName={deleteTarget?.title ?? ""} />
    </>
  );
}
