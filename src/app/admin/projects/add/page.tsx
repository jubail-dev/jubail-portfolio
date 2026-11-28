import type { Metadata } from "next";
import { ProjectForm } from "@/components/admin/projects/project-form";

export const metadata: Metadata = { title: "Add Project" };

export default function AddProjectPage() {
  return <ProjectForm />;
}
