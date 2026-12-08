import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import AdminShell from "@/components/admin/admin-shell";
import { AdminGuard } from "@/components/admin/admin-guard";

export const metadata: Metadata = {
  title: {
    default: "Admin Dashboard",
    template: "%s | Jubail Admin",
  },
  description: "Private portfolio management area.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
  alternates: {},
};

function AdminShellFallback() {
  return (
    <div
      role="status"
      className="flex min-h-screen items-center justify-center bg-background text-sm text-foreground-muted"
    >
      Loading admin...
    </div>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<AdminShellFallback />}>
      <AdminGuard>
        <AdminShell>{children}</AdminShell>
      </AdminGuard>
    </Suspense>
  );
}
