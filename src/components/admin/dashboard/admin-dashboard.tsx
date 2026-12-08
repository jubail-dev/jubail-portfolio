
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Download,
  Eye,
  FolderOpen,
  Mail,
  Plus,
  Settings,
  Star,
  User,
} from "lucide-react";
import { getAdminAnalytics } from "@/lib/api/analytics";
import { getMessages } from "@/lib/api/messages";
import { getAdminProjects } from "@/lib/api/projects";
import { getApiErrorMessage } from "@/lib/api/client";
import { getValidToken } from "@/lib/auth";
import type { AdminAnalytics, ContactMessage, ProjectRecord } from "@/lib/types";
import { Button } from "@/components/shared/button";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "@/components/shared/state-view";
import { MostViewedProjects } from "./most-viewed-projects";
import { RecentMessages } from "./recent-messages";
import { RecentProjects } from "./recent-projects";
import { StatCard } from "./stat-card";

interface DashboardData {
  analytics: AdminAnalytics | null;
  projects: ProjectRecord[];
  messages: ContactMessage[];
  totalMessages: number;
  unreadMessages: number;
}

type DashboardState =
  | { status: "loading" }
  | { status: "ready"; data: DashboardData }
  | { status: "error"; message: string };

function Panel({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-border bg-surface p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        {description ? (
          <p className="mt-1 text-xs text-foreground-muted">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

const actionLinkClass =
  "inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-primary-strong";

export function AdminDashboard() {
  const [state, setState] = useState<DashboardState>({
    status: "loading",
  });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const token = getValidToken();

    if (!token) {
      queueMicrotask(() =>
        setState({
          status: "error",
          message: "Your session is unavailable. Please sign in again.",
        }),
      );
      return;
    }

    let cancelled = false;

    async function loadDashboard(activeToken: string) {
      try {
        const [analytics, projects, messages, unreadResult] =
          await Promise.all([
            getAdminAnalytics(activeToken).catch(() => null),
            getAdminProjects(activeToken),
            getMessages(activeToken, {
              page: 1,
              limit: 5,
              sort: "newest",
            }),
            getMessages(activeToken, {
              isRead: false,
              page: 1,
              limit: 1,
            }),
          ]);

        if (cancelled) {
          return;
        }

        setState({
          status: "ready",
          data: {
            analytics,
            projects,
            messages: messages.messages,
            totalMessages: messages.pagination.totalMessages,
            unreadMessages: unreadResult.pagination.totalMessages,
          },
        });
      } catch (error) {
        if (cancelled) {
          return;
        }

        setState({
          status: "error",
          message: getApiErrorMessage(error),
        });
      }
    }

    void loadDashboard(token);

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  function handleRetry() {
    setState({ status: "loading" });
    setReloadKey((current) => current + 1);
  }

  if (state.status === "loading") {
    return <LoadingState label="Loading dashboard..." />;
  }

  if (state.status === "error") {
    return <ErrorState message={state.message} onRetry={handleRetry} />;
  }

  const {
    analytics,
    projects,
    messages,
    totalMessages,
    unreadMessages,
  } = state.data;

  const publishedCount = projects.filter(
    (project) => project.status === "published",
  ).length;

  const draftCount = projects.filter(
    (project) => project.status === "draft",
  ).length;

  const featuredCount = projects.filter(
    (project) => project.isFeatured,
  ).length;

  const readMessages = Math.max(0, totalMessages - unreadMessages);

  return (
    <div>
      <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Overview
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Good to see you<span className="text-primary">.</span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-foreground-muted">
            A live snapshot of your portfolio activity and content. Every
            available number comes from the API.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/projects/add"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-strong"
          >
            <Plus size={16} />
            Add Project
          </Link>

          <Link href="/admin/messages" className={actionLinkClass}>
            View Messages
          </Link>
        </div>
      </div>

      <section
        aria-label="Website analytics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          label="Total Visits"
          value={analytics?.totalWebsiteVisits ?? "Unavailable"}
          icon={Eye}
          tone="accent"
        />

        <StatCard
          label="Project Views"
          value={analytics?.totalProjectViews ?? "Unavailable"}
          icon={ArrowUpRight}
        />

        <StatCard
          label="Resume Downloads"
          value={analytics?.totalResumeDownloads ?? "Unavailable"}
          icon={Download}
        />

        <StatCard
          label="Contact Submissions"
          value={analytics?.totalContactSubmissions ?? "Unavailable"}
          icon={Mail}
        />
      </section>

      <section
        aria-label="Project statistics"
        className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          label="Total Projects"
          value={projects.length}
          icon={FolderOpen}
          tone="accent"
        />

        <StatCard
          label="Published"
          value={publishedCount}
          icon={ArrowUpRight}
        />

        <StatCard
          label="Drafts"
          value={draftCount}
          icon={FolderOpen}
        />

        <StatCard
          label="Featured"
          value={featuredCount}
          icon={Star}
          tone="accent"
        />
      </section>

      <section
        aria-label="Message statistics"
        className="mt-4 grid gap-4 sm:grid-cols-3"
      >
        <StatCard
          label="Total Messages"
          value={totalMessages}
          icon={Mail}
        />

        <StatCard
          label="Unread Messages"
          value={unreadMessages}
          icon={Mail}
          tone="accent"
        />

        <StatCard label="Read Messages" value={readMessages} icon={Mail} />
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel
          title="Most Viewed Projects"
          description="Based on recorded project view events."
        >
          {analytics ? (
            <MostViewedProjects projects={analytics.mostViewedProjects} />
          ) : (
            <EmptyState
              title="Analytics unavailable"
              description="Project view data could not be loaded. Please refresh the dashboard to try again."
            />
          )}
        </Panel>

        <Panel
          title="Recent Projects"
          description="Latest projects from the admin collection."
        >
          <RecentProjects projects={projects} />
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel
          title="Recent Messages"
          description="Newest visitor messages first."
        >
          <RecentMessages messages={messages} />
        </Panel>

        <Panel title="Quick Actions" description="Common management tasks.">
          <div className="flex flex-col gap-3">
            <Link href="/admin/projects/add" className={actionLinkClass}>
              <Plus size={16} />
              Add a new project
            </Link>

            <Link href="/admin/profile" className={actionLinkClass}>
              <User size={16} />
              Update portfolio profile
            </Link>

            <Link href="/admin/settings" className={actionLinkClass}>
              <Settings size={16} />
              Website settings
            </Link>

            <Link href="/" target="_blank" className={actionLinkClass}>
              View live site
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </Panel>
      </div>

      <div className="mt-8 flex justify-end">
        <Button variant="ghost" size="sm" onClick={handleRetry}>
          Refresh data
        </Button>
      </div>
    </div>
  );
}
