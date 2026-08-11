"use client";

import { useEffect, useState, useCallback } from "react";
import { FileText } from "lucide-react";
import { toast } from "sonner";
import {
  AdminPageHeader, AdminTable, AdminTableRow, AdminTableCell,
  AddButton, EditButton, DeleteButton, ConfirmDeleteModal,
  AdminModal, FormField, inputCls, textareaCls,
  SaveButton, EmptyState, TableSkeleton, Badge, AdminAlert,
} from "@/components/admin/admin-ui";

type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  body?: { heading: string; text: string }[];
};

function emptyPost(): Omit<Post, "slug"> & { slug?: string } {
  return { title: "", category: "SEO", excerpt: "", date: new Date().toISOString().split("T")[0], readTime: "5 min", author: "Pact Paradox", body: [] };
}

export default function BlogAdmin() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Post | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Post | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<ReturnType<typeof emptyPost>>(emptyPost());

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/blog", { cache: "no-store" });
      if (!res.ok) throw new Error(`${res.status}`);
      setPosts(await res.json());
    } catch {
      setError("Could not load blog posts.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  function openCreate() {
    setEditing(null);
    setForm(emptyPost());
    setFormOpen(true);
  }

  function openEdit(p: Post) {
    setEditing(p);
    setForm({ ...p, body: p.body ?? [] });
    setFormOpen(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editing ? `/api/blog/${editing.slug}` : "/api/blog";
      const method = editing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success(editing ? "Post updated." : "Post created.");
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
      const res = await fetch(`/api/blog/${deleteTarget.slug}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`Error ${res.status}`);
      toast.success("Post deleted.");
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
        title="Blog Posts"
        description="Manage blog content"
        action={<AddButton onClick={openCreate} label="Add post" />}
      />

      {error && <AdminAlert type="error" message={error} />}

      <AdminTable headers={["Title", "Category", "Author", "Date", "Actions"]}>
        {loading ? (
          <TableSkeleton rows={6} />
        ) : posts.length === 0 ? null : (
          posts.map((p) => (
            <AdminTableRow key={p.slug}>
              <AdminTableCell className="font-semibold text-white">{p.title}</AdminTableCell>
              <AdminTableCell><Badge>{p.category}</Badge></AdminTableCell>
              <AdminTableCell className="text-white/50">{p.author}</AdminTableCell>
              <AdminTableCell className="text-white/40">{p.date}</AdminTableCell>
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

      {!loading && posts.length === 0 && (
        <EmptyState icon={FileText} title="No posts yet" action={<AddButton onClick={openCreate} label="Add post" />} />
      )}

      <AdminModal open={formOpen} onClose={() => setFormOpen(false)} title={editing ? "Edit post" : "Add post"} size="xl">
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Title" required>
              <input className={inputCls} value={form.title} onChange={(e) => set("title", e.target.value)} required />
            </FormField>
            <FormField label="Slug">
              <input className={inputCls} value={form.slug ?? ""} onChange={(e) => set("slug", e.target.value)} />
            </FormField>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <FormField label="Category">
              <input className={inputCls} value={form.category} onChange={(e) => set("category", e.target.value)} />
            </FormField>
            <FormField label="Author">
              <input className={inputCls} value={form.author} onChange={(e) => set("author", e.target.value)} />
            </FormField>
            <FormField label="Date">
              <input type="date" className={inputCls} value={form.date} onChange={(e) => set("date", e.target.value)} />
            </FormField>
          </div>
          <FormField label="Excerpt" required>
            <textarea className={textareaCls} rows={3} value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} required />
          </FormField>
          <FormField label="Read time">
            <input className={inputCls} value={form.readTime} onChange={(e) => set("readTime", e.target.value)} placeholder="5 min" />
          </FormField>
          <div className="flex justify-end gap-3 border-t border-white/8 pt-4">
            <button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-white/10 px-5 py-2 text-sm font-semibold text-white/60 hover:bg-white/6">Cancel</button>
            <SaveButton loading={saving} label={editing ? "Save changes" : "Create post"} />
          </div>
        </form>
      </AdminModal>

      <ConfirmDeleteModal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={handleDelete} itemName={deleteTarget?.title ?? ""} />
    </>
  );
}
