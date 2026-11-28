
"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface ProjectScreenshotGalleryProps {
  screenshots: string[];
  projectTitle: string;
}

export function ProjectScreenshotGallery({
  screenshots,
  projectTitle,
}: ProjectScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (screenshots.length === 0) return null;

  function showPrevious() {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + screenshots.length) % screenshots.length,
    );
  }

  function showNext() {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % screenshots.length,
    );
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        {screenshots.map((screenshot, index) => (
          <button
            key={`${screenshot}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${projectTitle} screenshot ${index + 1}`}
            className="group relative aspect-video overflow-hidden rounded-xl border border-line bg-surface text-left"
          >
            <Image
              src={screenshot}
              alt={`${projectTitle} screenshot ${index + 1}`}
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <span className="absolute inset-0 flex items-center justify-center bg-charcoal/0 text-sm font-medium text-white opacity-0 transition group-hover:bg-charcoal/40 group-hover:opacity-100">
              Click to preview
            </span>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} screenshot preview`}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close preview"
            className="absolute right-5 top-5 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
          >
            <X size={24} />
          </button>

          {screenshots.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrevious();
                }}
                aria-label="Previous screenshot"
                className="absolute left-3 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:left-6"
              >
                <ChevronLeft size={28} />
              </button>

              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                aria-label="Next screenshot"
                className="absolute right-3 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:right-6"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}

          <div
            className="relative h-[80vh] w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={screenshots[activeIndex]}
              alt={`${projectTitle} screenshot ${activeIndex + 1}`}
              fill
              unoptimized
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <p className="absolute bottom-5 text-sm text-white/70">
            {activeIndex + 1} / {screenshots.length}
          </p>
        </div>
      )}
    </>
  );
}
