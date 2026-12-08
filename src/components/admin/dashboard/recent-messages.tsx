
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/shared/badge";
import { EmptyState } from "@/components/shared/state-view";
import type { ContactMessage } from "@/lib/types";

function formatDate(value: string): string {
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "Unknown date"
    : date.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
}

export function RecentMessages({ messages }: { messages: ContactMessage[] }) {
  if (messages.length === 0) {
    return (
      <EmptyState
        title="No messages yet"
        description="Visitor messages will appear here when they arrive."
      />
    );
  }

  return (
    <div className="flex flex-col divide-y divide-line">
      {messages.map((message) => (
        <Link
          key={message._id}
          href="/admin/messages"
          className="group flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary-strong">
                {message.fullName}
              </p>

              {!message.isRead ? <Badge tone="accent">New</Badge> : null}
            </div>

            <p className="mt-1 truncate text-xs text-foreground-muted">
              {message.subject}
            </p>

            <p className="mt-2 line-clamp-2 text-xs leading-5 text-foreground-muted">
              {message.message}
            </p>

            <p className="mt-2 text-[11px] uppercase tracking-wider text-foreground-muted">
              {formatDate(message.createdAt)}
            </p>
          </div>

          <ArrowUpRight
            size={16}
            className="mt-1 shrink-0 text-foreground-muted transition-colors group-hover:text-primary-strong"
          />
        </Link>
      ))}
    </div>
  );
}
