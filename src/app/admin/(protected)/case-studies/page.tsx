"use client";

import { useEffect, useState, useCallback } from "react";
import { BookOpen } from "lucide-react";
import { toast } from "sonner";
import {
  AdminPageHeader, AdminTable, AdminTableRow, AdminTableCell,
  AddButton, EditButton, DeleteButton, ConfirmDeleteModal,
  AdminModal, FormField, inputCls, textareaCls, TagsInput,
  SaveButton, EmptyState, TableSkeleton, AdminAlert,
} from "@/components/admin/admin-ui";

type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
  results: string[];
  problem?: string;
  strategy?: string[];
  execution?: string[];
  timeline?: string[];
  growth?: string[];
  outcome?: string;
  quote?: string;
};

function emptyCaseStudy(): Omit<CaseStudy, "slug"> & { slug?: string } {
  return { client: "", industry: "", title: "", summary: "", results: [], problem: "", strategy: [], execution: [], timeline: [], growth: [], outcome: "", quote: "" };
}

export default function CaseStudiesAdmin() {
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<CaseStudy | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CaseStudy | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<ReturnType<typeof emptyCaseStudy>>(emptyCaseStudy());

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/case-studies", { cache: "no-store" });
      if (!res.ok) throw new Error(`${res.status}`);
      setCases(await res.json());
    } catch {
      setError("Could not load case studies.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function openCreate() {
    setEditing(null);
    setForm(emptyCaseStudy());
    setFormOpen(true);
  }

  function openEdit(c: CaseStudy) {
    setEditing(c);
    setForm({ ...c, results: c.results ?? [], strategy: c.strategy ?? [], execution: c.execution ?? [], timeline: c.timeline ?? [], growth: c.growth ?? [] });
    setFormOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editing ? `/api/case-studies/${editing.slug}` : "/api/case-studies";
      const method = editing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success(editing ? "Case study updated." : "Case study created.");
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
      const res = await fetch(`/api/case-studies/${deleteTarget.slug}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success("Case study deleted.");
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
        title="Case Studies"
        description="Deep-dive client success stories"
        action={<AddButton onClick={openCreate} label="Add case study" />}
      />

      {error && <AdminAlert type="error" message={error} />}

      <AdminTable headers={["Client", "Industry", "Title", "Actions"]}>
        {loading ? (
          <TableSkeleton rows={6} />
        ) : cases.length === 0 ? null : (
          cases.map((c) => (
            <AdminTableRow key={c.slug}>
              <AdminTableCell className="font-semibold text-white">{c.client}</AdminTableCell>
              <AdminTableCell className="text-white/50">{c.industry}</AdminTableCell>
              <AdminTableCell className="max-w-md truncate text-white/60">{c.title}</AdminTableCell>
              <AdminTableCell>
                <div className="flex gap-1">
                  <EditButton onClick={() => openEdit(c)} />
                  <DeleteButton onClick={() => setDeleteTarget(c)} />
                </div>
              </AdminTableCell>
            </AdminTableRow>
          ))
        )}
      </AdminTable>

      {!loading && cases.length === 0 && (
        <EmptyState icon={BookOpen} title="No case studies yet" action={<AddButton onClick={openCreate} label="Add case study" />} />
      )}

      <AdminModal open={formOpen} onClose={() => setFormOpen(false)} title={editing ? "Edit case study" : "Add case study"} size="xl">
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Client" required>
              <input className={inputCls} value={form.client} onChange={(e) => set("client", e.target.value)} required />
            </FormField>
            <FormField label="Industry" required>
              <input className={inputCls} value={form.industry} onChange={(e) => set("industry", e.target.value)} required />
            </FormField>
          </div>
          <FormField label="Title" required>
            <input className={inputCls} value={form.title} onChange={(e) => set("title", e.target.value)} required />
          </FormField>
          <FormField label="Slug">
            <input className={inputCls} value={form.slug ?? ""} onChange={(e) => set("slug", e.target.value)} />
          </FormField>
          <FormField label="Summary" required>
            <textarea className={textareaCls} rows={3} value={form.summary} onChange={(e) => set("summary", e.target.value)} required />
          </FormField>
          <FormField label="Results" hint="Press Enter or comma to add results">
            <TagsInput value={form.results} onChange={(v) => set("results", v)} placeholder="e.g. +412% organic growth" />
          </FormField>
          <FormField label="Problem">
            <textarea className={textareaCls} rows={3} value={form.problem ?? ""} onChange={(e) => set("problem", e.target.value)} />
          </FormField>
          <FormField label="Outcome">
            <textarea className={textareaCls} rows={3} value={form.outcome ?? ""} onChange={(e) => set("outcome", e.target.value)} />
          </FormField>
          <FormField label="Quote">
            <textarea className={textareaCls} rows={2} value={form.quote ?? ""} onChange={(e) => set("quote", e.target.value)} />
          </FormField>
          <div className="flex justify-end gap-3 border-t border-white/8 pt-4">
            <button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-white/10 px-5 py-2 text-sm font-semibold text-white/60 hover:bg-white/6">Cancel</button>
            <SaveButton loading={saving} label={editing ? "Save changes" : "Create case study"} />
          </div>
        </form>
      </AdminModal>

      <ConfirmDeleteModal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} itemName={deleteTarget?.client ?? ""} />
    </>
  );
}
