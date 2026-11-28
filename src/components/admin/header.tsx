
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, LogOut, Menu } from "lucide-react";
import { Button } from "@/components/shared/button";

interface AdminHeaderProps {
  onMenuClick: () => void;
  onLogout: () => void;
  unreadCount?: number;
}

const pageTitles: Record<string, string> = {
  "/admin/dashboard": "Overview",
  "/admin/projects": "Projects",
  "/admin/projects/add": "Add Project",
  "/admin/skills": "Skills",
  "/admin/education": "Education",
  "/admin/experience": "Experience",
  "/admin/achievements": "Achievements",
  "/admin/messages": "Messages",
  "/admin/profile": "Profile",
  "/admin/settings": "Website Settings",
};

function getPageTitle(pathname: string): string {
  if (pageTitles[pathname]) {
    return pageTitles[pathname];
  }

  if (pathname.startsWith("/admin/projects/")) {
    return pathname.endsWith("/edit") ? "Edit Project" : "Project Details";
  }

  return "Admin";
}

export function AdminHeader({
  onMenuClick,
  onLogout,
  unreadCount,
}: AdminHeaderProps) {
  const pathname = usePathname();
  const title = getPageTitle(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-4 border-b border-line bg-surface/95 px-5 backdrop-blur-md sm:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          aria-label="Open admin navigation"
          onClick={onMenuClick}
          className="rounded-md p-2 text-charcoal transition-colors hover:bg-surface-raised lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className="min-w-0">
          <p className="text-xs uppercase tracking-[0.2em] text-muted">
            Admin
          </p>
          <h1 className="truncate text-base font-semibold text-charcoal sm:text-lg">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/admin/messages"
          aria-label="Open messages"
          className="relative rounded-full border border-line p-2.5 text-muted transition-colors hover:border-accent hover:text-accent-bright"
        >
          <Bell size={18} />

          {typeof unreadCount === "number" && unreadCount > 0 ? (
            <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          ) : null}
        </Link>

        <span className="hidden items-center gap-2 border-l border-line pl-3 sm:flex">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-sm font-semibold text-accent-bright">
            J
          </span>

          <span className="hidden md:block">
            <span className="block text-sm font-medium text-charcoal">
              Jubail
            </span>
            <span className="block text-xs text-muted">Owner</span>
          </span>
        </span>

        <Button variant="ghost" size="sm" onClick={onLogout}>
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  );
}
