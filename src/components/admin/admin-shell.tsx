import { AdminSidebar } from "./admin-sidebar";

export function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[oklch(0.1_0.004_285)] text-white">
      <AdminSidebar />
      <div className="lg:pl-64">
        <main className="min-h-screen p-6 pt-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
