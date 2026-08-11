"use client";

import { useEffect, useState, useCallback } from "react";
import { MessageSquare, Eye } from "lucide-react";
import {
  AdminPageHeader, AdminTable, AdminTableRow, AdminTableCell,
  DeleteButton, ConfirmDeleteModal, EmptyState, TableSkeleton,
  AdminAlert, Badge, AdminModal,
} from "@/components/admin/admin-ui";
import { toast } from "sonner";

type Enquiry = {
  id?: string | number;
  name: string;
  email: string;
  company?: string;
  service?: string;
  budget?: string;
  message: string;
  created_at?: string;
  status?: "new" | "read" | "replied";
};

const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export default function EnquiriesAdmin() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [viewing, setViewing] = useState<Enquiry | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Enquiry | null>(null);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/contact/submissions", { cache: "no-store" });
      if (!res.ok) throw new Error(`${res.status}`);
      setEnquiries(await res.json());
    } catch { setError("Could not load enquiries."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      if (deleteTarget.id == null) { toast.error("Cannot delete: missing ID."); return; }
      const res = await fetch(`/api/contact/submissions/${deleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success("Enquiry deleted."); setDeleteTarget(null); load();
    } catch { toast.error("Delete failed."); }
  }

  const statusVariant = (s?: string) => s === "replied" ? "success" : s === "read" ? "warning" : "danger";

  return (
    <>
      <AdminPageHeader title="Contact Enquiries" description="Messages received via the contact form" />
      {error && <AdminAlert type="error" message={error} />}
      <AdminTable headers={["Name", "Email", "Service", "Date", "Status", "Actions"]}>
        {loading ? <TableSkeleton rows={6} /> : enquiries.length === 0 ? null : (
          enquiries.map((e, i) => (
            <AdminTableRow key={e.id ?? i}>
              <AdminTableCell className="font-semibold text-white">{e.name}</AdminTableCell>
              <AdminTableCell className="text-white/60">{e.email}</AdminTableCell>
              <AdminTableCell className="text-white/40">{e.service || "—"}</AdminTableCell>
              <AdminTableCell className="text-white/40">{e.created_at ? new Date(e.created_at).toLocaleDateString() : "—"}</AdminTableCell>
              <AdminTableCell><Badge variant={statusVariant(e.status)}>{e.status ?? "new"}</Badge></AdminTableCell>
              <AdminTableCell>
                <div className="flex gap-1">
                  <button onClick={() => setViewing(e)} className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/40 hover:bg-white/8 hover:text-white" aria-label="View"><Eye className="h-3.5 w-3.5" /></button>
                  <DeleteButton onClick={() => setDeleteTarget(e)} />
                </div>
              </AdminTableCell>
            </AdminTableRow>
          ))
        )}
      </AdminTable>
      {!loading && enquiries.length === 0 && <EmptyState icon={MessageSquare} title="No enquiries yet" description="Contact form submissions will appear here." />}

      {/* View detail modal */}
      <AdminModal open={!!viewing} onClose={() => setViewing(null)} title="Enquiry detail" size="lg">
        {viewing && (
          <div className="space-y-4 text-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><p className="text-xs font-bold uppercase tracking-wider text-white/40">Name</p><p className="mt-1 text-white">{viewing.name}</p></div>
              <div><p className="text-xs font-bold uppercase tracking-wider text-white/40">Email</p><p className="mt-1 text-white">{viewing.email}</p></div>
              {viewing.company && <div><p className="text-xs font-bold uppercase tracking-wider text-white/40">Company</p><p className="mt-1 text-white">{viewing.company}</p></div>}
              {viewing.service && <div><p className="text-xs font-bold uppercase tracking-wider text-white/40">Service</p><p className="mt-1 text-white">{viewing.service}</p></div>}
              {viewing.budget && <div><p className="text-xs font-bold uppercase tracking-wider text-white/40">Budget</p><p className="mt-1 text-white">{viewing.budget}</p></div>}
              {viewing.created_at && <div><p className="text-xs font-bold uppercase tracking-wider text-white/40">Date</p><p className="mt-1 text-white">{new Date(viewing.created_at).toLocaleString()}</p></div>}
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white/40">Message</p>
              <p className="mt-2 leading-relaxed text-white/80">{viewing.message}</p>
            </div>
            <div className="flex justify-end pt-2">
              <a href={`mailto:${viewing.email}`} className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[oklch(0.58_0.235_22)] to-[oklch(0.66_0.24_32)] px-6 text-sm font-semibold text-white">
                Reply via email
              </a>
            </div>
          </div>
        )}
      </AdminModal>

      <ConfirmDeleteModal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} itemName={deleteTarget?.name ?? ""} />
    </>
  );
}
