import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/dashboard/admin-dashboard";

export const metadata: Metadata = {
  title: "Overview",
  description: "Portfolio activity and content overview.",
};

export default function AdminDashboardPage() {
  return <AdminDashboard />;
}
