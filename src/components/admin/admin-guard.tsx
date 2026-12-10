"use client";

import {
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  getAuthServerSnapshot,
  getAuthSnapshot,
  subscribeToAuth,
} from "@/lib/auth";
import { LoadingState } from "@/components/shared/state-view";
import { notify } from "@/components/shared/toast";

/**
 * Client-side gate for the admin area. It reflects the server-verified
 * session state from the BFF; the backend remains the real authorization
 * boundary for every admin API call.
 */
export function AdminGuard({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const auth = useSyncExternalStore(
    subscribeToAuth,
    getAuthSnapshot,
    getAuthServerSnapshot,
  );
  const wasAuthenticated = useRef(false);
  const hasNotified = useRef(false);

  useEffect(() => {
    if (pathname === "/admin/login") {
      wasAuthenticated.current = false;
      hasNotified.current = false;
      return;
    }

    if (auth.status === "authenticated") {
      wasAuthenticated.current = true;
      hasNotified.current = false;
      return;
    }

    if (auth.status === "loading" || hasNotified.current) {
      return;
    }

    hasNotified.current = true;

    if (wasAuthenticated.current) {
      notify.error("Your session has ended. Please sign in again.");
    }

    wasAuthenticated.current = false;
    router.replace("/admin/login");
  }, [auth.status, pathname, router]);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (auth.status !== "authenticated") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-5">
        <LoadingState label="Checking your session..." />
      </div>
    );
  }

  return <>{children}</>;
}
