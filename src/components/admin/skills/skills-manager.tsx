"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { deleteSkill, getAdminSkills, getApiErrorMessage } from "@/lib/api";
import { getValidToken } from "@/lib/auth";
import type { SkillRecord } from "@/lib/types";
import { Button } from "@/components/shared/button";
import { Badge } from "@/components/shared/badge";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { EmptyState, ErrorState, LoadingState } from "@/components/shared/state-view";
import { notify } from "@/components/shared/toast";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { SkillForm } from "./skill-form";

type ListState =
  | { status: "loading" }
  | { status: "ready"; items: SkillRecord[] }
  | { status: "error"; message: string };

export function SkillsManager() {
  const [state, setState] = useState<ListState>({ status: "loading" });
  const [editing, setEditing] = useState<SkillRecord | "new" | null>(null);
  const [deleting, setDeleting] = useState<SkillRecord | null>(null);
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
        const items = await getAdminSkills(activeToken);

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
      await deleteSkill(deleting._id, token);
      notify.success("Skill deleted successfully.");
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
        title="Skills"
        description="Organize the technologies and tools shown on the public portfolio."
        action={
          <Button onClick={() => setEditing("new")}>
            <Plus size={16} />
            Add Skill
          </Button>
        }
      />

      {editing ? (
        <SkillForm
          initial={editing === "new" ? null : editing}
          onSaved={() => {
            setEditing(null);
            reload();
          }}
          onCancel={() => setEditing(null)}
        />
      ) : null}

      {state.status === "loading" ? <LoadingState label="Loading skills..." /> : null}

      {state.status === "error" ? (
        <ErrorState message={state.message} onRetry={reload} />
      ) : null}

      {state.status === "ready" ? (
        state.items.length === 0 ? (
          <EmptyState title="No skills yet" description="Add your first skill to get started." />
        ) : (
          <div className="overflow-hidden rounded-xl border border-border bg-surface">
            <div className="hidden grid-cols-[2fr_1.5fr_0.6fr_0.7fr_1fr] gap-4 border-b border-border px-6 py-4 text-xs uppercase tracking-wider text-foreground-muted md:grid">
              <span>Name</span>
              <span>Category</span>
              <span>Order</span>
              <span>Status</span>
              <span className="text-right">Actions</span>
            </div>

            {state.items.map((skill) => (
              <div
                key={skill._id}
                className="grid gap-4 border-b border-border px-6 py-4 last:border-b-0 md:grid-cols-[2fr_1.5fr_0.6fr_0.7fr_1fr] md:items-center"
              >
                <p className="text-sm font-medium text-foreground">{skill.name}</p>
                <p className="text-sm text-foreground-muted">{skill.category}</p>
                <p className="text-sm text-foreground-muted">{skill.displayOrder}</p>
                <div>
                  <Badge tone={skill.isActive ? "success" : "neutral"}>
                    {skill.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <div className="flex gap-2 md:justify-end">
                  <Button variant="secondary" size="sm" onClick={() => setEditing(skill)}>
                    Edit
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => setDeleting(skill)}>
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : null}

      <ConfirmDialog
        open={deleting !== null}
        title="Delete skill?"
        description={`"${deleting?.name ?? ""}" will be removed from the portfolio.`}
        confirmLabel="Delete"
        busy={busy}
        onCancel={() => setDeleting(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
