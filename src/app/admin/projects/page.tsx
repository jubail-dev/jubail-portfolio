import type { Metadata } from "next";
import { ProjectsManager } from "@/components/admin/projects/projects-manager";

export const metadata: Metadata = { title: "Projects" };

export default function AdminProjectsPage() {
  return <ProjectsManager />;
}
