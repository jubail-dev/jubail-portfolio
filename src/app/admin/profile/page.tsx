import type { Metadata } from "next";
import { ProfileForm } from "@/components/admin/profile/profile-form";

export const metadata: Metadata = { title: "Profile" };

export default function AdminProfilePage() {
  return <ProfileForm />;
}
