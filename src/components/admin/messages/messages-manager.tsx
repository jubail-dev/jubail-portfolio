"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Mail, Search, X } from "lucide-react";
import {
  deleteMessage,
  getApiErrorMessage,
  getMessages,
  setMessageReadStatus,
  type MessageQuery,
} from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import type { ContactMessage, MessageListResponse } from "@/lib/types";
import { Button } from "@/components/shared/button";
import { Badge } from "@/components/shared/badge";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { useDialogA11y } from "@/components/shared/use-dialog-a11y";
import { TextInput, SelectInput } from "@/components/shared/fields";
import { FormField } from "@/components/shared/form-field";
import { EmptyState, ErrorState, LoadingState } from "@/components/shared/state-view";
import { notify } from "@/components/shared/toast";
import { AdminPageHeader } from "@/components/admin/admin-page-header";

type ListState =
  | { status: "loading" }
  | { status: "ready"; response: MessageListResponse }
  | { status: "error"; message: string };

function formatDate(value: string): string {
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "Unknown date"
    : date.toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
}

function replyHref(message: ContactMessage): string {
  return `mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`;
}

export function MessagesManager() {
  const [searchInput, setSearchInput] = useState("");
  const [query, setQuery] = useState<MessageQuery>({
    isRead: undefined,
    sort: "newest",
    page: 1,
    limit: 10,
  });
  const [state, setState] = useState<ListState>({ status: "loading" });
  const [detail, setDetail] = useState<ContactMessage | null>(null);
  const [deleting, setDeleting] = useState<ContactMessage | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const detailRef = useDialogA11y<HTMLDivElement>(detail !== null, () =>
    setDetail(null),
  );

  useEffect(() => {
    const token = getValidToken();

    if (!token) {
      return;
    }

    let cancelled = false;

    async function load(activeToken: string) {
      try {
        const response = await getMessages(activeToken, query);

        if (!cancelled) {
          setState({ status: "ready", response });
        }
      } catch (error) {
        if (!cancelled) {
          setState({ status: "error", message: getApiErrorMessage(error) });
        }
      }
    }

    void load(token);

    return () => {
      cancelled = true;
    };
  }, [query, reloadKey]);

  function reload() {
    setState({ status: "loading" });
    setReloadKey((current) => current + 1);
  }

  function applySearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuery((current) => ({ ...current, search: searchInput.trim() || undefined, page: 1 }));
  }

  async function toggleRead(message: ContactMessage) {
    const token = getValidToken();

    if (!token) {
      notify.error("Your session is no longer valid.");
      return;
    }

    setBusyId(message._id);

    try {
      await setMessageReadStatus(message._id, !message.isRead, token);
      notify.success(message.isRead ? "Marked as unread." : "Marked as read.");
      setDetail(null);
      reload();
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    } finally {
      setBusyId(null);
    }
  }

  async function confirmDelete() {
    const token = getValidToken();

    if (!deleting || !token) {
      return;
    }

    setBusyId(deleting._id);

    try {
      await deleteMessage(deleting._id, token);
      notify.success("Message deleted successfully.");
      setDeleting(null);
      setDetail(null);
      reload();
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    } finally {
      setBusyId(null);
    }
  }

  const pagination = state.status === "ready" ? state.response.pagination : null;
  const messages = state.status === "ready" ? state.response.messages : [];

  return (
    <div>
      <AdminPageHeader
        title="Messages"
        description="Visitor messages are stored in the database. Replying opens your email app — no reply status is claimed."
      />

      <form onSubmit={applySearch} className="mb-6 grid gap-4 rounded-xl border border-border bg-surface p-5 sm:grid-cols-2 lg:grid-cols-4">
        <FormField label="Search" htmlFor="message-search">
          <div className="relative">
            <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-foreground-muted" />
            <TextInput
              id="message-search"
              placeholder="Name, email, subject..."
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              className="pl-9"
            />
          </div>
        </FormField>

        <FormField label="Status" htmlFor="read-filter">
          <SelectInput
            id="read-filter"
            value={query.isRead === undefined ? "all" : String(query.isRead)}
            onChange={(event) =>
              setQuery((current) => ({
                ...current,
                isRead: event.target.value === "all" ? undefined : event.target.value === "true",
                page: 1,
              }))
            }
          >
            <option value="all">All</option>
            <option value="false">Unread</option>
            <option value="true">Read</option>
          </SelectInput>
        </FormField>

        <FormField label="Sort" htmlFor="message-sort">
          <SelectInput
            id="message-sort"
            value={query.sort}
            onChange={(event) =>
              setQuery((current) => ({
                ...current,
                sort: event.target.value as "newest" | "oldest",
                page: 1,
              }))
            }
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </SelectInput>
        </FormField>

        <div className="flex items-end gap-3">
          <Button type="submit" size="sm">Search</Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearchInput("");
              setQuery((current) => ({ ...current, search: undefined, page: 1 }));
            }}
          >
            Clear
          </Button>
        </div>
      </form>

      {state.status === "loading" ? <LoadingState label="Loading messages..." /> : null}

      {state.status === "error" ? (
        <ErrorState message={state.message} onRetry={reload} />
      ) : null}

      {state.status === "ready" ? (
        messages.length === 0 ? (
          <EmptyState title="No messages found" description="Try a different search or filter." />
        ) : (
          <div className="flex flex-col gap-4">
            {messages.map((message) => (
              <article key={message._id} className="rounded-xl border border-border bg-surface p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-semibold text-foreground">{message.fullName}</h2>
                      <Badge tone={message.isRead ? "neutral" : "accent"}>
                        {message.isRead ? "Read" : "Unread"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-primary">{message.email}</p>
                    <p className="mt-3 text-sm font-medium text-foreground">{message.subject}</p>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-foreground-muted">{message.message}</p>
                    <p className="mt-3 text-[11px] uppercase tracking-wider text-foreground-muted">
                      {formatDate(message.createdAt)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Button variant="secondary" size="sm" onClick={() => setDetail(message)}>
                      View
                    </Button>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleRead(message)}
                      disabled={busyId === message._id}
                    >
                      {message.isRead ? "Mark Unread" : "Mark Read"}
                    </Button>

                    <a
                      href={replyHref(message)}
                      className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-primary-strong"
                    >
                      <Mail size={14} />
                      Reply
                    </a>

                    <Button variant="danger" size="sm" onClick={() => setDeleting(message)} disabled={busyId === message._id}>
                      Delete
                    </Button>
                  </div>
                </div>
              </article>
            ))}

            {pagination ? (
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <p className="text-xs text-foreground-muted">
                  Page {pagination.currentPage} of {Math.max(pagination.totalPages, 1)} · {pagination.totalMessages} total
                </p>

                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={!pagination.hasPreviousPage}
                    onClick={() => setQuery((current) => ({ ...current, page: current.page ? current.page - 1 : 1 }))}
                  >
                    Previous
                  </Button>

                  <Button
                    variant="secondary"
                    size="sm"
                    disabled={!pagination.hasNextPage}
                    onClick={() => setQuery((current) => ({ ...current, page: (current.page ?? 1) + 1 }))}
                  >
                    Next
                  </Button>
                </div>
              </div>
            ) : null}
          </div>
        )
      ) : null}

      {detail ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-overlay p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setDetail(null);
            }
          }}
        >
          <div
            ref={detailRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="message-detail-title"
            tabIndex={-1}
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="message-detail-title" className="text-xl font-semibold text-foreground">
                  {detail.subject}
                </h2>
                <p className="mt-2 text-xs text-foreground-muted">
                  From {detail.fullName} · {detail.email}
                </p>
              </div>

              <button
                type="button"
                aria-label="Close message"
                onClick={() => setDetail(null)}
                className="rounded-md p-2 text-foreground-muted transition-colors hover:bg-surface-muted hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 whitespace-pre-wrap rounded-lg border border-border bg-background p-5 text-sm leading-7 text-foreground-muted">
              {detail.message}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button variant="secondary" size="sm" onClick={() => toggleRead(detail)} disabled={busyId === detail._id}>
                {detail.isRead ? "Mark Unread" : "Mark Read"}
              </Button>

              <a
                href={replyHref(detail)}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-strong"
              >
                <Mail size={14} />
                Reply via Email
              </a>

              <Button variant="danger" size="sm" onClick={() => { setDeleting(detail); setDetail(null); }}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      <ConfirmDialog
        open={deleting !== null}
        title="Delete message?"
        description={`The message from "${deleting?.fullName ?? ""}" will be permanently removed.`}
        confirmLabel="Delete Message"
        busy={busyId !== null}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
