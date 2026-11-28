import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
  alternates: {},
};

export default function NotFound() {
  return (
    <main id="main-content" className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-ink px-6 py-20">
      <div className="w-full max-w-2xl text-center">
        <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent-bright">
          <Compass size={30} />
        </div>

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent-bright">
          404 — Page Not Found
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
          This page went off the map<span className="text-accent-bright">.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-muted">
          The page you are looking for does not exist, has moved, or is no longer
          published. Let&apos;s get you back to something useful.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-bright"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-charcoal transition-colors hover:border-accent hover:text-accent-bright"
          >
            Browse Projects
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </main>
  );
}
