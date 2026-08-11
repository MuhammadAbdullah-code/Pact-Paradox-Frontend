"use client";

import { useEffect, useState, useCallback } from "react";
import { HelpCircle } from "lucide-react";
import { toast } from "sonner";
import {
  AdminPageHeader, AdminTable, AdminTableRow, AdminTableCell,
  AddButton, EditButton, DeleteButton, ConfirmDeleteModal,
  AdminModal, FormField, inputCls, textareaCls,
  SaveButton, EmptyState, TableSkeleton, AdminAlert,
} from "@/components/admin/admin-ui";

type Faq = { id?: string | number; q: string; a: string };
const empty = (): Faq => ({ q: "", a: "" });

export default function FaqAdmin() {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Faq | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Faq | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Faq>(empty());

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/faqs", { cache: "no-store" });
      if (!res.ok) throw new Error(`${res.status}`);
      setFaqs(await res.json());
    } catch {
      setError("Could not load FAQs.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const isEdit = editing && editing.id != null;
      const url = isEdit ? `/api/faqs/${editing!.id}` : "/api/faqs";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success(isEdit ? "FAQ updated." : "FAQ added.");
      setFormOpen(false);
      load();
    } catch { toast.error("Save failed."); } finally { setSaving(false); }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      if (deleteTarget.id == null) { toast.error("Cannot delete: missing ID."); return; }
      const res = await fetch(`/api/faqs/${deleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success("FAQ deleted.");
      setDeleteTarget(null);
      load();
    } catch { toast.error("Delete failed."); }
  }

  return (
    <>
      <AdminPageHeader title="FAQ" description="Frequently asked questions shown on Pricing and FAQ pages" action={<AddButton onClick={() => { setEditing(null); setForm(empty()); setFormOpen(true); }} label="Add question" />} />
      {error && <AdminAlert type="error" message={error} />}
      <AdminTable headers={["Question", "Answer preview", "Actions"]}>
        {loading ? <TableSkeleton rows={5} /> : faqs.length === 0 ? null : (
          faqs.map((f, i) => (
            <AdminTableRow key={f.id ?? i}>
              <AdminTableCell className="max-w-sm font-medium text-white">{f.q}</AdminTableCell>
              <AdminTableCell className="max-w-md truncate text-white/40">{f.a}</AdminTableCell>
              <AdminTableCell>
                <div className="flex gap-1">
                  <EditButton onClick={() => { setEditing(f); setForm(f); setFormOpen(true); }} />
                  <DeleteButton onClick={() => setDeleteTarget(f)} />
                </div>
              </AdminTableCell>
            </AdminTableRow>
          ))
        )}
      </AdminTable>
      {!loading && faqs.length === 0 && <EmptyState icon={HelpCircle} title="No FAQs yet" action={<AddButton onClick={() => { setEditing(null); setForm(empty()); setFormOpen(true); }} label="Add question" />} />}
      <AdminModal open={formOpen} onClose={() => setFormOpen(false)} title={editing?.id != null ? "Edit FAQ" : "Add FAQ"} size="md">
        <form onSubmit={handleSave} className="space-y-4">
          <FormField label="Question" required><input className={inputCls} value={form.q} onChange={(e) => setForm((f) => ({ ...f, q: e.target.value }))} required /></FormField>
          <FormField label="Answer" required><textarea className={textareaCls} rows={5} value={form.a} onChange={(e) => setForm((f) => ({ ...f, a: e.target.value }))} required /></FormField>
          <div className="flex justify-end gap-3 border-t border-white/8 pt-4">
            <button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-white/10 px-5 py-2 text-sm font-semibold text-white/60 hover:bg-white/6">Cancel</button>
            <SaveButton loading={saving} label={editing?.id != null ? "Save changes" : "Add FAQ"} />
          </div>
        </form>
      </AdminModal>
      <ConfirmDeleteModal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} itemName={deleteTarget?.q ?? ""} />
    </>
  );
}
