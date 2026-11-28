"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Keeps public-only chrome out of /admin without converting server components to client. */
export function PublicOnly({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) return null;

  return <>{children}</>;
}
