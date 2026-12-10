
"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { logout } from "@/lib/api/auth";
import { getMessages } from "@/lib/api/messages";
import { getValidToken } from "@/lib/auth";
import { notify } from "@/components/shared/toast";
import { AdminHeader } from "./header";
import { AdminSidebar } from "./sidebar";

export default function AdminShell({ children }: { children: ReactNode }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState<number | undefined>(undefined);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/admin/login") {
      return;
    }

    // The BFF attaches the real token from the HttpOnly cookie; this value
    // only signals that an admin API call is intended.
    const token = getValidToken() ?? "cookie-session";

    let cancelled = false;

    async function loadUnreadCount(activeToken: string) {
      try {
        const result = await getMessages(activeToken, {
          isRead: false,
          page: 1,
          limit: 1,
        });

        if (!cancelled) {
          setUnreadCount(result.pagination.totalMessages);
        }
      } catch {
        // Notification badge is non-critical; never disrupt admin navigation.
      }
    }

    void loadUnreadCount(token);

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  async function handleLogout() {
    await logout();
    notify.success("You have been signed out.");
    router.replace("/admin/login");
  }

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-background-subtle text-foreground">
      <a
        href="#admin-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[110] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <AdminSidebar
        isDrawerOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
      />

      <div className="lg:pl-72">
        <AdminHeader
          onMenuClick={() => setIsDrawerOpen(true)}
          onLogout={handleLogout}
          unreadCount={unreadCount}
        />

        <main
          id="admin-content"
          className="mx-auto max-w-7xl px-5 py-10 sm:px-8"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
