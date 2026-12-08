"use client";

import { Link2, Share2 } from "lucide-react";
import { notify } from "@/components/shared/toast";

const buttonClass =
  "inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-primary-strong";

export function ShareButtons({ title }: { title: string }) {
  async function handleNativeShare() {
    if (!navigator.share) {
      await copyLink();
      return;
    }

    try {
      await navigator.share({ title, url: window.location.href });
    } catch {
      // A cancelled share sheet is not an error worth reporting.
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      notify.success("Project link copied to clipboard.");
    } catch {
      notify.error("Could not copy the project link.");
    }
  }

  return (
    <div className="flex flex-wrap gap-3">
      <button type="button" onClick={handleNativeShare} className={buttonClass}>
        <Share2 size={16} />
        Share
      </button>

      <button type="button" onClick={copyLink} className={buttonClass}>
        <Link2 size={16} />
        Copy Link
      </button>
    </div>
  );
}
