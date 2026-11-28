import type { Metadata } from "next";
import { SkillsManager } from "@/components/admin/skills/skills-manager";

export const metadata: Metadata = { title: "Skills" };

export default function AdminSkillsPage() {
  return <SkillsManager />;
}
