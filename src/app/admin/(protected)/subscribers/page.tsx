"use client";

import { useEffect, useState, useCallback } from "react";
import { Mail, Download } from "lucide-react";
import { toast } from "sonner";
import {
  AdminPageHeader, AdminTable, AdminTableRow, AdminTableCell,
  DeleteButton, ConfirmDeleteModal, EmptyState, TableSkeleton,
  AdminAlert, Badge,
} from "@/components/admin/admin-ui";

type Subscriber = { id?: string | number; email: string; subscribed_at?: string; status?: string };

export default function SubscribersAdmin() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<Subscriber | null>(null);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/newsletter/subscribers", { cache: "no-store" });
      if (!res.ok) throw new Error(`${res.status}`);
      setSubscribers(await res.json());
    } catch { setError("Could not load subscribers."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      if (deleteTarget.id == null) { toast.error("Cannot delete: missing ID."); return; }
      const res = await fetch(`/api/newsletter/subscribers/${deleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success("Subscriber removed."); setDeleteTarget(null); load();
    } catch { toast.error("Delete failed."); }
  }

  function exportCsv() {
    const header = "email,subscribed_at,status";
    const rows = subscribers.map((s) => `${s.email},${s.subscribed_at ?? ""},${s.status ?? "active"}`);
    const blob = new Blob([[header, ...rows].join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "subscribers.csv"; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <AdminPageHeader
        title="Newsletter Subscribers"
        description={`${subscribers.length} subscriber${subscribers.length !== 1 ? "s" : ""}`}
        action={
          <button
            onClick={exportCsv}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 px-5 text-sm font-semibold text-white/70 transition-colors hover:bg-white/6"
          >
            <Download className="h-4 w-4" /> Export CSV
          </button>
        }
      />
      {error && <AdminAlert type="error" message={error} />}
      <AdminTable headers={["Email", "Subscribed", "Status", "Actions"]}>
        {loading ? <TableSkeleton rows={6} /> : subscribers.length === 0 ? null : (
          subscribers.map((s, i) => (
            <AdminTableRow key={s.id ?? i}>
              <AdminTableCell className="font-medium text-white">{s.email}</AdminTableCell>
              <AdminTableCell className="text-white/40">{s.subscribed_at ? new Date(s.subscribed_at).toLocaleDateString() : "—"}</AdminTableCell>
              <AdminTableCell><Badge variant={s.status === "unsubscribed" ? "warning" : "success"}>{s.status ?? "active"}</Badge></AdminTableCell>
              <AdminTableCell><DeleteButton onClick={() => setDeleteTarget(s)} /></AdminTableCell>
            </AdminTableRow>
          ))
        )}
      </AdminTable>
      {!loading && subscribers.length === 0 && <EmptyState icon={Mail} title="No subscribers yet" description="Subscribers will appear here after signing up via the newsletter form." />}
      <ConfirmDeleteModal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} itemName={deleteTarget?.email ?? ""} />
    </>
  );
}
