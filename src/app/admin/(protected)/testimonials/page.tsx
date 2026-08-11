"use client";

import { useEffect, useState, useCallback } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import {
  AdminPageHeader, AdminTable, AdminTableRow, AdminTableCell,
  AddButton, EditButton, DeleteButton, ConfirmDeleteModal,
  AdminModal, FormField, inputCls, textareaCls,
  SaveButton, EmptyState, TableSkeleton, AdminAlert,
} from "@/components/admin/admin-ui";

type Testimonial = {
  id?: string | number;
  name: string;
  role: string;
  company: string;
  text: string;
};

const empty = (): Testimonial => ({ name: "", role: "", company: "", text: "" });

export default function TestimonialsAdmin() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Testimonial | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Testimonial>(empty());

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/testimonials", { cache: "no-store" });
      if (!res.ok) throw new Error(`${res.status}`);
      setItems(await res.json());
    } catch {
      setError("Could not load testimonials.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function openCreate() {
    setEditing(null);
    setForm(empty());
    setFormOpen(true);
  }

  function openEdit(t: Testimonial) {
    setEditing(t);
    setForm(t);
    setFormOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const isEdit = editing && editing.id != null;
      const url = isEdit ? `/api/testimonials/${editing!.id}` : "/api/testimonials";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success(isEdit ? "Testimonial updated." : "Testimonial added.");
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
      if (deleteTarget.id == null) { toast.error("Cannot delete: missing ID."); return; }
      const res = await fetch(`/api/testimonials/${deleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success("Testimonial deleted.");
      setDeleteTarget(null);
      load();
    } catch {
      toast.error("Delete failed.");
    }
  }

  const set = (k: keyof Testimonial, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <>
      <AdminPageHeader
        title="Testimonials"
        description="Client quotes shown on the homepage and testimonials page"
        action={<AddButton onClick={openCreate} label="Add testimonial" />}
      />
      {error && <AdminAlert type="error" message={error} />}
      <AdminTable headers={["Name", "Role", "Company", "Quote", "Actions"]}>
        {loading ? (
          <TableSkeleton rows={5} />
        ) : items.length === 0 ? null : (
          items.map((t, i) => (
            <AdminTableRow key={t.id ?? i}>
              <AdminTableCell className="font-semibold text-white">{t.name}</AdminTableCell>
              <AdminTableCell className="text-white/50">{t.role}</AdminTableCell>
              <AdminTableCell className="text-white/50">{t.company}</AdminTableCell>
              <AdminTableCell className="max-w-xs truncate text-white/40">{t.text}</AdminTableCell>
              <AdminTableCell>
                <div className="flex gap-1">
                  <EditButton onClick={() => openEdit(t)} />
                  <DeleteButton onClick={() => setDeleteTarget(t)} />
                </div>
              </AdminTableCell>
            </AdminTableRow>
          ))
        )}
      </AdminTable>
      {!loading && items.length === 0 && (
        <EmptyState icon={Star} title="No testimonials yet" action={<AddButton onClick={openCreate} label="Add testimonial" />} />
      )}
      <AdminModal open={formOpen} onClose={() => setFormOpen(false)} title={editing?.id != null ? "Edit testimonial" : "Add testimonial"} size="md">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Name" required>
              <input className={inputCls} value={form.name} onChange={(e) => set("name", e.target.value)} required />
            </FormField>
            <FormField label="Role" required>
              <input className={inputCls} value={form.role} onChange={(e) => set("role", e.target.value)} required />
            </FormField>
          </div>
          <FormField label="Company" required>
            <input className={inputCls} value={form.company} onChange={(e) => set("company", e.target.value)} required />
          </FormField>
          <FormField label="Quote" required>
            <textarea className={textareaCls} rows={4} value={form.text} onChange={(e) => set("text", e.target.value)} required />
          </FormField>
          <div className="flex justify-end gap-3 border-t border-white/8 pt-4">
            <button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-white/10 px-5 py-2 text-sm font-semibold text-white/60 hover:bg-white/6">Cancel</button>
            <SaveButton loading={saving} label={editing?.id != null ? "Save changes" : "Add testimonial"} />
          </div>
        </form>
      </AdminModal>
      <ConfirmDeleteModal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} itemName={deleteTarget?.name ?? ""} />
    </>
  );
}
