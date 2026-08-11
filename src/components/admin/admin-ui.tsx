"use client";

import { useState, useTransition, useEffect } from "react";
import { createPortal } from "react-dom";
import { Pencil, Trash2, Plus, X, Save, Loader2, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Page header ─────────────────────────────────────────────────────────────

export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex items-start justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">{title}</h1>
        {description && <p className="mt-1 text-sm text-white/50">{description}</p>}
      </div>
      {action}
    </div>
  );
}

// ─── Stat card ───────────────────────────────────────────────────────────────

export function StatCard({
  label,
  value,
  icon: Icon,
  color = "primary",
}: {
  label: string;
  value: number | string;
  icon: React.ElementType;
  color?: "primary" | "blue" | "green" | "purple" | "orange";
}) {
  const colors = {
    primary: "from-[oklch(0.58_0.235_22)] to-[oklch(0.66_0.24_32)]",
    blue: "from-blue-600 to-blue-500",
    green: "from-emerald-600 to-emerald-500",
    purple: "from-purple-600 to-purple-500",
    orange: "from-orange-600 to-orange-500",
  };

  return (
    <div className="rounded-2xl border border-white/8 bg-white/4 p-6">
      <div className={cn("mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br text-white shadow-lg", colors[color])}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="font-display text-3xl font-bold text-white">{value}</p>
      <p className="mt-1 text-sm text-white/50">{label}</p>
    </div>
  );
}

// ─── Data table ──────────────────────────────────────────────────────────────

export function AdminTable({
  headers,
  children,
  empty,
}: {
  headers: string[];
  children: React.ReactNode;
  empty?: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/8">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/8 bg-white/4">
              {headers.map((h) => (
                <th
                  key={h}
                  className="px-5 py-3.5 text-left text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white/40"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
      {!children && (
        <div className="py-16 text-center text-sm text-white/30">{empty ?? "No items yet."}</div>
      )}
    </div>
  );
}

export function AdminTableRow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <tr className={cn("border-b border-white/5 transition-colors last:border-0 hover:bg-white/3", className)}>
      {children}
    </tr>
  );
}

export function AdminTableCell({ children, className }: { children: React.ReactNode; className?: string }) {
  return <td className={cn("px-5 py-4 text-white/80", className)}>{children}</td>;
}

// ─── Action buttons ───────────────────────────────────────────────────────────

export function EditButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/40 transition-colors hover:bg-white/8 hover:text-white"
      aria-label="Edit"
    >
      <Pencil className="h-3.5 w-3.5" />
    </button>
  );
}

export function DeleteButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/40 transition-colors hover:bg-red-500/15 hover:text-red-400"
      aria-label="Delete"
    >
      <Trash2 className="h-3.5 w-3.5" />
    </button>
  );
}

export function AddButton({ onClick, label = "Add new" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[oklch(0.58_0.235_22)] to-[oklch(0.66_0.24_32)] px-5 text-sm font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
    >
      <Plus className="h-4 w-4" />
      {label}
    </button>
  );
}

// ─── Modal ────────────────────────────────────────────────────────────────────

export function AdminModal({
  open,
  onClose,
  title,
  children,
  size = "md",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  // Prevent body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!mounted || !open) return null;

  const widths = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-4xl" };

  const modal = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Panel */}
      <div
        className={cn(
          "relative w-full rounded-2xl border border-white/10 bg-[oklch(0.16_0.008_285)] shadow-2xl",
          widths[size],
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/8 px-6 py-5">
          <h2 id="modal-title" className="font-display text-lg font-bold text-white">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-lg text-white/40 transition-colors hover:bg-white/8 hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[75vh] overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );

  // Render into document.body via portal
  return createPortal(modal, document.body);
}

// ─── Form helpers ─────────────────────────────────────────────────────────────

export function FormField({
  label,
  required,
  children,
  hint,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-white/60">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-white/30">{hint}</p>}
    </div>
  );
}

export const inputCls =
  "h-10 w-full rounded-xl border border-white/12 bg-white/6 px-4 text-sm text-white placeholder-white/25 outline-none transition-colors focus:border-[oklch(0.634_0.235_27.5)] focus:ring-2 focus:ring-[oklch(0.634_0.235_27.5)]/20";

export const textareaCls =
  "w-full rounded-xl border border-white/12 bg-white/6 px-4 py-3 text-sm text-white placeholder-white/25 outline-none transition-colors focus:border-[oklch(0.634_0.235_27.5)] focus:ring-2 focus:ring-[oklch(0.634_0.235_27.5)]/20 resize-y";

export const selectCls =
  "h-10 w-full rounded-xl border border-white/12 bg-[oklch(0.18_0.008_285)] px-4 text-sm text-white outline-none transition-colors focus:border-[oklch(0.634_0.235_27.5)] focus:ring-2 focus:ring-[oklch(0.634_0.235_27.5)]/20";

// ─── Confirm Delete dialog ────────────────────────────────────────────────────

export function ConfirmDeleteModal({
  open,
  onClose,
  onConfirm,
  itemName,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  itemName: string;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <AdminModal open={open} onClose={onClose} title="Confirm delete" size="sm">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-red-500/15 text-red-400">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <div>
          <p className="font-semibold text-white">Delete &ldquo;{itemName}&rdquo;?</p>
          <p className="mt-1 text-sm text-white/50">This action cannot be undone.</p>
        </div>
        <div className="flex w-full gap-3 pt-2">
          <button
            onClick={onClose}
            className="flex-1 rounded-xl border border-white/10 py-2.5 text-sm font-semibold text-white/70 transition-colors hover:bg-white/6"
          >
            Cancel
          </button>
          <button
            onClick={() => startTransition(onConfirm)}
            disabled={pending}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500/80 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-500 disabled:opacity-60"
          >
            {pending && <Loader2 className="h-4 w-4 animate-spin" />}
            Delete
          </button>
        </div>
      </div>
    </AdminModal>
  );
}

// ─── Save button ──────────────────────────────────────────────────────────────

export function SaveButton({ loading, label = "Save changes" }: { loading?: boolean; label?: string }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-[oklch(0.58_0.235_22)] to-[oklch(0.66_0.24_32)] px-6 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
      {label}
    </button>
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────

export function Badge({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger";
}) {
  const variants = {
    default: "bg-white/8 text-white/60",
    success: "bg-emerald-500/15 text-emerald-400",
    warning: "bg-amber-500/15 text-amber-400",
    danger: "bg-red-500/15 text-red-400",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider",
        variants[variant],
      )}
    >
      {children}
    </span>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: React.ElementType;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 py-20 text-center">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-white/6 text-white/30">
        <Icon className="h-7 w-7" />
      </div>
      <p className="font-semibold text-white/60">{title}</p>
      {description && <p className="mt-1 text-sm text-white/30">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

// ─── Loading skeleton ─────────────────────────────────────────────────────────

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i} className="border-b border-white/5">
          {Array.from({ length: 4 }).map((_, j) => (
            <td key={j} className="px-5 py-4">
              <div className="h-4 animate-pulse rounded bg-white/6" style={{ width: `${60 + (j * 15) % 30}%` }} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

// ─── Alert ────────────────────────────────────────────────────────────────────

export function AdminAlert({
  type = "error",
  message,
}: {
  type?: "error" | "success" | "info";
  message: string;
}) {
  const styles = {
    error: "border-red-500/30 bg-red-500/10 text-red-400",
    success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    info: "border-blue-500/30 bg-blue-500/10 text-blue-400",
  };
  return (
    <div className={cn("rounded-xl border px-4 py-3 text-sm", styles[type])}>
      {message}
    </div>
  );
}

// ─── Tags input ───────────────────────────────────────────────────────────────

export function TagsInput({
  value,
  onChange,
  placeholder,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
}) {
  const [input, setInput] = useState("");

  function add() {
    const trimmed = input.trim();
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed]);
    }
    setInput("");
  }

  function remove(tag: string) {
    onChange(value.filter((t) => t !== tag));
  }

  return (
    <div className="min-h-10 w-full rounded-xl border border-white/12 bg-white/6 p-2 transition-colors focus-within:border-[oklch(0.634_0.235_27.5)] focus-within:ring-2 focus-within:ring-[oklch(0.634_0.235_27.5)]/20">
      <div className="flex flex-wrap gap-1.5">
        {value.map((tag) => (
          <span
            key={tag}
            className="flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium text-white"
          >
            {tag}
            <button
              type="button"
              onClick={() => remove(tag)}
              className="text-white/40 hover:text-white"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add();
            } else if (e.key === "Backspace" && !input && value.length) {
              onChange(value.slice(0, -1));
            }
          }}
          onBlur={add}
          placeholder={value.length === 0 ? placeholder : ""}
          className="min-w-[100px] flex-1 bg-transparent px-1 text-sm text-white placeholder-white/25 outline-none"
        />
      </div>
    </div>
  );
}
