"use client";

import {
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  clearToken,
  getStoredToken,
  getValidToken,
  subscribeToAuth,
} from "@/lib/auth";
import { LoadingState } from "@/components/shared/state-view";
import { notify } from "@/components/shared/toast";

function getSnapshot(): boolean {
  return getValidToken() !== null;
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Client-side gate for the admin area. The backend remains the real
 * authorization boundary — this only prevents protected UI from rendering
 * while unauthenticated and redirects when the JWT is missing or expired.
 */
export function AdminGuard({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isAuthenticated = useSyncExternalStore(
    subscribeToAuth,
    getSnapshot,
    getServerSnapshot,
  );
  const hasNotified = useRef(false);

  useEffect(() => {
    if (pathname === "/admin/login") {
      return;
    }

    // Read the storage directly here: during hydration useSyncExternalStore
    // still reports the server snapshot (false), which would redirect a valid
    // session on refresh before the client snapshot has been applied.
    if (getValidToken()) {
      hasNotified.current = false;
      return;
    }

    if (hasNotified.current) {
      return;
    }

    hasNotified.current = true;

    if (getStoredToken()) {
      notify.error("Your session has expired. Please sign in again.");
    }

    clearToken();
    router.replace("/admin/login");
  }, [isAuthenticated, pathname, router]);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-5">
        <LoadingState label="Checking your session..." />
      </div>
    );
  }

  return <>{children}</>;
}
