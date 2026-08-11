"use client";

import { useEffect, useState, useCallback } from "react";
import { DollarSign } from "lucide-react";
import { toast } from "sonner";
import {
  AdminPageHeader, AdminTable, AdminTableRow, AdminTableCell,
  AddButton, EditButton, DeleteButton, ConfirmDeleteModal,
  AdminModal, FormField, inputCls, textareaCls, TagsInput,
  SaveButton, EmptyState, TableSkeleton, Badge, AdminAlert,
} from "@/components/admin/admin-ui";

type PricingPlan = {
  id?: string | number;
  name: string;
  tagline: string;
  price: string;
  features: string[];
  cta: string;
  featured: boolean;
};

const empty = (): PricingPlan => ({ name: "", tagline: "", price: "", features: [], cta: "Get started", featured: false });

export default function PricingAdmin() {
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<PricingPlan | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PricingPlan | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<PricingPlan>(empty());

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/pricing", { cache: "no-store" });
      if (!res.ok) throw new Error(`${res.status}`);
      setPlans(await res.json());
    } catch {
      setError("Could not load pricing plans.");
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

  function openEdit(p: PricingPlan) {
    setEditing(p);
    setForm({ ...p, features: p.features ?? [] });
    setFormOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const isEdit = editing && editing.id != null;
      const url = isEdit ? `/api/pricing/${editing!.id}` : "/api/pricing";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success(isEdit ? "Plan updated." : "Plan created.");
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
      const res = await fetch(`/api/pricing/${deleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success("Plan deleted.");
      setDeleteTarget(null);
      load();
    } catch {
      toast.error("Delete failed.");
    }
  }

  const set = (k: keyof PricingPlan, v: unknown) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <>
      <AdminPageHeader title="Pricing Plans" description="Manage subscription tiers" action={<AddButton onClick={openCreate} label="Add plan" />} />
      {error && <AdminAlert type="error" message={error} />}
      <AdminTable headers={["Name", "Price", "Features", "Featured", "Actions"]}>
        {loading ? <TableSkeleton rows={3} /> : plans.length === 0 ? null : (
          plans.map((p, i) => (
            <AdminTableRow key={p.id ?? i}>
              <AdminTableCell className="font-semibold text-white">{p.name}</AdminTableCell>
              <AdminTableCell className="text-white/60">${p.price}/mo</AdminTableCell>
              <AdminTableCell className="text-white/40">{p.features?.length ?? 0} features</AdminTableCell>
              <AdminTableCell>{p.featured ? <Badge variant="success">Yes</Badge> : <Badge>No</Badge>}</AdminTableCell>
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
      {!loading && plans.length === 0 && <EmptyState icon={DollarSign} title="No pricing plans yet" action={<AddButton onClick={openCreate} label="Add plan" />} />}
      <AdminModal open={formOpen} onClose={() => setFormOpen(false)} title={editing?.id != null ? "Edit plan" : "Add plan"} size="lg">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Name" required><input className={inputCls} value={form.name} onChange={(e) => set("name", e.target.value)} required /></FormField>
            <FormField label="Price (numeric)" required><input className={inputCls} value={form.price} onChange={(e) => set("price", e.target.value)} required placeholder="4999" /></FormField>
          </div>
          <FormField label="Tagline" required><input className={inputCls} value={form.tagline} onChange={(e) => set("tagline", e.target.value)} required /></FormField>
          <FormField label="Features" hint="Press Enter or comma to add"><TagsInput value={form.features} onChange={(v) => set("features", v)} placeholder="Add feature..." /></FormField>
          <FormField label="CTA text"><input className={inputCls} value={form.cta} onChange={(e) => set("cta", e.target.value)} /></FormField>
          <FormField label="Featured plan?"><label className="flex items-center gap-2 text-sm text-white/70"><input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} className="h-4 w-4" /> Mark as featured</label></FormField>
          <div className="flex justify-end gap-3 border-t border-white/8 pt-4">
            <button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-white/10 px-5 py-2 text-sm font-semibold text-white/60 hover:bg-white/6">Cancel</button>
            <SaveButton loading={saving} label={editing?.id != null ? "Save changes" : "Create plan"} />
          </div>
        </form>
      </AdminModal>
      <ConfirmDeleteModal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} itemName={deleteTarget?.name ?? ""} />
    </>
  );
}
