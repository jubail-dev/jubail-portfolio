"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import {
  deleteAchievement,
  getAdminAchievements,
  getApiErrorMessage,
} from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import type { AchievementRecord } from "@/lib/types";
import { Button } from "@/components/shared/button";
import { Badge } from "@/components/shared/badge";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState, ErrorState, LoadingState } from "@/components/shared/state-view";
import { notify } from "@/components/shared/toast";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AchievementForm } from "./achievement-form";

type ListState =
  | { status: "loading" }
  | { status: "ready"; items: AchievementRecord[] }
  | { status: "error"; message: string };

export function AchievementsManager() {
  const [state, setState] = useState<ListState>({ status: "loading" });
  const [editing, setEditing] = useState<AchievementRecord | "new" | null>(null);
  const [deleting, setDeleting] = useState<AchievementRecord | null>(null);
  const [busy, setBusy] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const token = getValidToken();

    if (!token) {
      return;
    }

    let cancelled = false;

    async function load(activeToken: string) {
      try {
        const items = await getAdminAchievements(activeToken);

        if (!cancelled) {
          setState({ status: "ready", items });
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
  }, [reloadKey]);

  function reload() {
    setState({ status: "loading" });
    setReloadKey((current) => current + 1);
  }

  async function confirmDelete() {
    const token = getValidToken();

    if (!deleting || !token) {
      return;
    }

    setBusy(true);

    try {
      await deleteAchievement(deleting._id, token);
      notify.success("Achievement deleted successfully.");
      setDeleting(null);
      reload();
    } catch (error) {
      notify.error(getApiErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <AdminPageHeader
        title="Achievements"
        description="Showcase certifications, course milestones, and recognition."
        action={
          <Button onClick={() => setEditing("new")}>
            <Plus size={16} />
            Add Achievement
          </Button>
        }
      />

      {editing ? (
        <AchievementForm
          initial={editing === "new" ? null : editing}
          onSaved={() => {
            setEditing(null);
            reload();
          }}
          onCancel={() => setEditing(null)}
        />
      ) : null}

      {state.status === "loading" ? <LoadingState label="Loading achievements..." /> : null}

      {state.status === "error" ? (
        <ErrorState message={state.message} onRetry={reload} />
      ) : null}

      {state.status === "ready" ? (
        state.items.length === 0 ? (
          <EmptyState title="No achievements yet" description="Add your first achievement." />
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {state.items.map((item) => (
              <article key={item._id} className="rounded-xl border border-border bg-surface p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-base font-semibold text-foreground">{item.title}</h2>
                    <p className="mt-1 text-sm text-primary">{item.issuingOrganization}</p>
                    <p className="mt-1 text-xs text-foreground-muted">{item.date}</p>
                  </div>
                  <Badge tone={item.isActive ? "success" : "neutral"}>
                    {item.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>

                {item.certificateImage && item.certificateResourceType !== "raw" ? (
                  <Image
                    src={item.certificateImage}
                    alt={`${item.title} certificate`}
                    width={200}
                    height={130}
                    unoptimized
                    className="mt-4 rounded-lg border border-border object-cover"
                  />
                ) : null}

                {item.certificateLink ? (
                  <a
                    href={item.certificateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm text-primary hover:underline"
                  >
                    View certificate link
                  </a>
                ) : null}

                <div className="mt-6 flex gap-2 border-t border-border pt-5">
                  <Button variant="secondary" size="sm" onClick={() => setEditing(item)}>
                    Edit
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => setDeleting(item)}>
                    Delete
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )
      ) : null}

      <ConfirmDialog
        open={deleting !== null}
        title="Delete achievement?"
        description={`"${deleting?.title ?? ""}" and its certificate reference will be removed.`}
        confirmLabel="Delete"
        busy={busy}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
