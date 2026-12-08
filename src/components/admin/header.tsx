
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
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-4 border-b border-border bg-surface/95 px-5 backdrop-blur-md sm:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          aria-label="Open admin navigation"
          onClick={onMenuClick}
          className="rounded-md p-2 text-foreground transition-colors hover:bg-surface-elevated lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className="min-w-0">
          <p className="text-xs uppercase tracking-[0.2em] text-foreground-muted">
            Admin
          </p>
          <h1 className="truncate text-base font-semibold text-foreground sm:text-lg">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/admin/messages"
          aria-label="Open messages"
          className="relative rounded-full border border-border p-2.5 text-foreground-muted transition-colors hover:border-accent hover:text-primary-strong"
        >
          <Bell size={18} />

          {typeof unreadCount === "number" && unreadCount > 0 ? (
            <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          ) : null}
        </Link>

        <span className="hidden items-center gap-2 border-l border-border pl-3 sm:flex">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/40 bg-primary/10 text-sm font-semibold text-primary">
            J
          </span>

          <span className="hidden md:block">
            <span className="block text-sm font-medium text-foreground">
              Jubail
            </span>
            <span className="block text-xs text-foreground-muted">Owner</span>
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
