"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import {
  deleteEducation,
  getAdminEducation,
  getApiErrorMessage,
} from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import type { EducationRecord } from "@/lib/types";
import { Button } from "@/components/shared/button";
import { Badge } from "@/components/shared/badge";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState, ErrorState, LoadingState } from "@/components/shared/state-view";
import { notify } from "@/components/shared/toast";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { EducationForm } from "./education-form";

type ListState =
  | { status: "loading" }
  | { status: "ready"; items: EducationRecord[] }
  | { status: "error"; message: string };

export function EducationManager() {
  const [state, setState] = useState<ListState>({ status: "loading" });
  const [editing, setEditing] = useState<EducationRecord | "new" | null>(null);
  const [deleting, setDeleting] = useState<EducationRecord | null>(null);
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
        const items = await getAdminEducation(activeToken);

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
      await deleteEducation(deleting._id, token);
      notify.success("Education entry deleted successfully.");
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
        title="Education"
        description="Manage the academic timeline shown on the public portfolio."
        action={
          <Button onClick={() => setEditing("new")}>
            <Plus size={16} />
            Add Education
          </Button>
        }
      />

      {editing ? (
        <EducationForm
          initial={editing === "new" ? null : editing}
          onSaved={() => {
            setEditing(null);
            reload();
          }}
          onCancel={() => setEditing(null)}
        />
      ) : null}

      {state.status === "loading" ? <LoadingState label="Loading education..." /> : null}

      {state.status === "error" ? (
        <ErrorState message={state.message} onRetry={reload} />
      ) : null}

      {state.status === "ready" ? (
        state.items.length === 0 ? (
          <EmptyState title="No education entries" description="Add your first education entry." />
        ) : (
          <div className="grid gap-4 lg:grid-cols-2">
            {state.items.map((item) => (
              <article key={item._id} className="rounded-xl border border-border bg-surface p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-base font-semibold text-foreground">{item.institutionName}</h2>
                    <p className="mt-1 text-sm text-primary">{item.degreeProgram}</p>
                    <p className="mt-1 text-xs text-foreground-muted">{item.departmentSubject}</p>
                  </div>
                  <Badge tone={item.isActive ? "success" : "neutral"}>
                    {item.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>

                <p className="mt-4 text-xs text-foreground-muted">
                  {item.studyDuration} · {item.currentStatus} · Order {item.displayOrder}
                </p>

                {item.academicAchievements.length > 0 ? (
                  <ul className="mt-4 list-disc space-y-1 pl-5 text-xs leading-6 text-foreground-muted">
                    {item.academicAchievements.map((achievement, index) => (
                      <li key={`${achievement}-${index}`}>{achievement}</li>
                    ))}
                  </ul>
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
        title="Delete education entry?"
        description={`"${deleting?.institutionName ?? ""}" will be permanently removed.`}
        confirmLabel="Delete"
        busy={busy}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
