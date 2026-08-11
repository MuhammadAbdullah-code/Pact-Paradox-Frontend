"use client";

import { useEffect, useState, useCallback } from "react";
import { Users } from "lucide-react";
import { toast } from "sonner";
import {
  AdminPageHeader, AdminTable, AdminTableRow, AdminTableCell,
  AddButton, EditButton, DeleteButton, ConfirmDeleteModal,
  AdminModal, FormField, inputCls, textareaCls,
  SaveButton, EmptyState, TableSkeleton, AdminAlert,
} from "@/components/admin/admin-ui";

type TeamMember = { id?: string | number; name: string; role: string; bio: string; avatar: string; linkedin: string };
const empty = (): TeamMember => ({ name: "", role: "", bio: "", avatar: "", linkedin: "" });

export default function TeamAdmin() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<TeamMember | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<TeamMember>(empty());

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/team", { cache: "no-store" });
      if (!res.ok) throw new Error(`${res.status}`);
      setMembers(await res.json());
    } catch { setError("Could not load team members."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault(); setSaving(true);
    try {
      const isEdit = editing && editing.id != null;
      const url = isEdit ? `/api/team/${editing!.id}` : "/api/team";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success(isEdit ? "Member updated." : "Member added.");
      setFormOpen(false); load();
    } catch { toast.error("Save failed."); } finally { setSaving(false); }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      if (deleteTarget.id == null) { toast.error("Cannot delete: missing ID."); return; }
      const res = await fetch(`/api/team/${deleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success("Member removed."); setDeleteTarget(null); load();
    } catch { toast.error("Delete failed."); }
  }

  const set = (k: keyof TeamMember, v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <>
      <AdminPageHeader title="Team" description="People shown on the About page" action={<AddButton onClick={() => { setEditing(null); setForm(empty()); setFormOpen(true); }} label="Add member" />} />
      {error && <AdminAlert type="error" message={error} />}
      <AdminTable headers={["Name", "Role", "LinkedIn", "Actions"]}>
        {loading ? <TableSkeleton rows={4} /> : members.length === 0 ? null : (
          members.map((m, i) => (
            <AdminTableRow key={m.id ?? i}>
              <AdminTableCell className="font-semibold text-white">{m.name}</AdminTableCell>
              <AdminTableCell className="text-white/50">{m.role}</AdminTableCell>
              <AdminTableCell className="text-white/40 max-w-xs truncate">{m.linkedin || "—"}</AdminTableCell>
              <AdminTableCell>
                <div className="flex gap-1">
                  <EditButton onClick={() => { setEditing(m); setForm(m); setFormOpen(true); }} />
                  <DeleteButton onClick={() => setDeleteTarget(m)} />
                </div>
              </AdminTableCell>
            </AdminTableRow>
          ))
        )}
      </AdminTable>
      {!loading && members.length === 0 && <EmptyState icon={Users} title="No team members yet" action={<AddButton onClick={() => { setEditing(null); setForm(empty()); setFormOpen(true); }} label="Add member" />} />}
      <AdminModal open={formOpen} onClose={() => setFormOpen(false)} title={editing?.id != null ? "Edit member" : "Add member"} size="lg">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Name" required><input className={inputCls} value={form.name} onChange={(e) => set("name", e.target.value)} required /></FormField>
            <FormField label="Role" required><input className={inputCls} value={form.role} onChange={(e) => set("role", e.target.value)} required /></FormField>
          </div>
          <FormField label="Bio"><textarea className={textareaCls} rows={3} value={form.bio} onChange={(e) => set("bio", e.target.value)} /></FormField>
          <FormField label="Avatar URL" hint="Full URL or relative path to image"><input className={inputCls} value={form.avatar} onChange={(e) => set("avatar", e.target.value)} placeholder="https://..." /></FormField>
          <FormField label="LinkedIn URL"><input type="url" className={inputCls} value={form.linkedin} onChange={(e) => set("linkedin", e.target.value)} placeholder="https://linkedin.com/in/..." /></FormField>
          <div className="flex justify-end gap-3 border-t border-white/8 pt-4">
            <button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-white/10 px-5 py-2 text-sm font-semibold text-white/60 hover:bg-white/6">Cancel</button>
            <SaveButton loading={saving} label={editing?.id != null ? "Save changes" : "Add member"} />
          </div>
        </form>
      </AdminModal>
      <ConfirmDeleteModal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} itemName={deleteTarget?.name ?? ""} />
    </>
  );
}
