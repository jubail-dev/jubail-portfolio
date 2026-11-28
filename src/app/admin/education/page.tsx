import type { Metadata } from "next";
import { EducationManager } from "@/components/admin/education/education-manager";

export const metadata: Metadata = { title: "Education" };

export default function AdminEducationPage() {
  return <EducationManager />;
}
