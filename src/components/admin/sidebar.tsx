
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDialogA11y } from "@/components/shared/use-dialog-a11y";
import {
  Award,
  Briefcase,
  FolderOpen,
  GraduationCap,
  LayoutDashboard,
  Library,
  Mail,
  Settings,
  User,
  X,
  type LucideIcon,
} from "lucide-react";

interface AdminSidebarProps {
  isDrawerOpen: boolean;
  onClose: () => void;
}

const adminNavItems: Array<{ href: string; label: string; icon: LucideIcon }> = [
  { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projects", icon: FolderOpen },
  { href: "/admin/skills", label: "Skills", icon: Library },
  { href: "/admin/education", label: "Education", icon: GraduationCap },
  { href: "/admin/experience", label: "Experience", icon: Briefcase },
  { href: "/admin/achievements", label: "Achievements", icon: Award },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/profile", label: "Profile", icon: User },
  { href: "/admin/settings", label: "Website Settings", icon: Settings },
];

function Brand() {
  return (
    <Link href="/admin/dashboard" className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#38B982]/40 bg-[#38B982]/10 text-sm font-bold text-[#38B982]">
        J
      </span>

      <span>
        <span className="block text-base font-bold tracking-wider text-[#F2F5F0]">
          JUBAIL<span className="text-[#38B982]">.</span>
        </span>
        <span className="block text-xs tracking-widest text-[#A1ADA4]">
          ADMIN PANEL
        </span>
      </span>
    </Link>
  );
}

function NavList({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Admin navigation" className="flex flex-col gap-1">
      {adminNavItems.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition-colors ${
              isActive
                ? "border border-[#38B982]/30 bg-[#38B982]/10 text-[#38B982]"
                : "border border-transparent text-[#A1ADA4] hover:bg-[#12261E]-elevated hover:text-[#F2F5F0]"
            }`}
          >
            <Icon size={18} className="shrink-0" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarFooter({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="mt-auto border-t border-[#2C4034] pt-5">
      <Link
        href="/"
        onClick={onNavigate}
        className="flex items-center gap-2 text-xs text-[#A1ADA4] transition-colors hover:text-[#8FE6BC]"
      >
        View public portfolio
      </Link>
    </div>
  );
}

export function AdminSidebar({ isDrawerOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();
  const drawerRef = useDialogA11y<HTMLElement>(isDrawerOpen, onClose);

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col border-r border-[#2C4034] bg-[#12261E] px-5 py-7 lg:flex">
        <Brand />

        <div className="mt-10 flex flex-1 flex-col">
          <NavList pathname={pathname} />
          <SidebarFooter />
        </div>
      </aside>

      {isDrawerOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close admin navigation"
            onClick={onClose}
            className="absolute inset-0 h-full w-full bg-overlay"
          />

          <aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Admin navigation"
            tabIndex={-1}
            className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col border-r border-[#2C4034] bg-[#12261E] px-5 py-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <Brand />

              <button
                type="button"
                aria-label="Close admin navigation"
                onClick={onClose}
                className="rounded-md p-2 text-[#A1ADA4] transition-colors hover:bg-[#12261E]-elevated hover:text-[#F2F5F0]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-10 flex flex-1 flex-col">
              <NavList pathname={pathname} onNavigate={onClose} />
              <SidebarFooter onNavigate={onClose} />
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
