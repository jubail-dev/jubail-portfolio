
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";

interface ProjectScreenshotGalleryProps {
  screenshots: string[];
  projectTitle: string;
}

export function ProjectScreenshotGallery({
  screenshots,
  projectTitle,
}: ProjectScreenshotGalleryProps) {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const dragRef = useRef({
    dragging: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  const resetZoom = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  const closePreview = () => {
    setActiveIndex(null);
    resetZoom();
  };

  const changeZoom = (amount: number) => {
    setZoom((current) => {
      const next = Math.min(4, Math.max(1, current + amount));

      if (next === 1) {
        setPosition({ x: 0, y: 0 });
      }

      return next;
    });
  };

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + screenshots.length) % screenshots.length,
    );
    resetZoom();
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % screenshots.length,
    );
    resetZoom();
  };

  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      function step(direction: number) {
        setActiveIndex(
          (current) =>
            current === null
              ? null
              : (current + direction + screenshots.length) % screenshots.length,
        );
        setZoom(1);
        setPosition({ x: 0, y: 0 });
      }

      if (event.key === "Escape") {
        setActiveIndex(null);
        setZoom(1);
        setPosition({ x: 0, y: 0 });
      }
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, screenshots.length]);

  if (screenshots.length === 0) return null;

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2">
        {screenshots.map((screenshot, index) => (
          <button
            key={`${screenshot}-${index}`}
            type="button"
            onClick={() => {
              setActiveIndex(index);
              resetZoom();
            }}
            aria-label={`View ${projectTitle} screenshot ${index + 1}`}
            data-cursor-label="Preview"
            className="group relative aspect-video overflow-hidden rounded-card border border-border bg-surface text-left"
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

      <AnimatePresence>
        {activeIndex !== null ? (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} screenshot preview`}
            onClick={closePreview}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
          <button
            type="button"
            onClick={closePreview}
            aria-label="Close preview"
            className="absolute right-5 top-5 z-20 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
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
                className="absolute left-3 z-20 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:left-6"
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
                className="absolute right-3 z-20 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20 sm:right-6"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}

          <div
            className="relative flex h-[80vh] w-full max-w-6xl items-center justify-center overflow-hidden"
            onClick={(event) => event.stopPropagation()}
            onWheel={(event) => {
              event.preventDefault();
              changeZoom(event.deltaY < 0 ? 0.25 : -0.25);
            }}
            onDoubleClick={() => {
              if (zoom > 1) {
                resetZoom();
              } else {
                setZoom(2);
              }
            }}
            onPointerDown={(event) => {
              if (zoom <= 1) return;

              event.currentTarget.setPointerCapture(event.pointerId);

              dragRef.current = {
                dragging: true,
                startX: event.clientX,
                startY: event.clientY,
                originX: position.x,
                originY: position.y,
              };
            }}
            onPointerMove={(event) => {
              if (!dragRef.current.dragging) return;

              setPosition({
                x:
                  dragRef.current.originX +
                  event.clientX -
                  dragRef.current.startX,
                y:
                  dragRef.current.originY +
                  event.clientY -
                  dragRef.current.startY,
              });
            }}
            onPointerUp={() => {
              dragRef.current.dragging = false;
            }}
            onPointerCancel={() => {
              dragRef.current.dragging = false;
            }}
          >
            <div
              className="relative h-full w-full transition-transform duration-200"
              style={{
                transform: `translate(${position.x}px, ${position.y}px) scale(${zoom})`,
                cursor: zoom > 1 ? "grab" : "zoom-in",
              }}
            >
              <Image
                src={screenshots[activeIndex]}
                alt={`${projectTitle} screenshot ${activeIndex + 1}`}
                fill
                unoptimized
                sizes="100vw"
                draggable={false}
                className="pointer-events-none select-none object-contain"
              />
            </div>
          </div>

          <div
            className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-overlay p-2 text-white backdrop-blur-md"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => changeZoom(-0.25)}
              disabled={zoom <= 1}
              aria-label="Zoom out"
              className="rounded-full p-2 transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ZoomOut size={19} />
            </button>

            <span className="min-w-14 text-center text-xs font-medium tabular-nums">
              {Math.round(zoom * 100)}%
            </span>

            <button
              type="button"
              onClick={() => changeZoom(0.25)}
              disabled={zoom >= 4}
              aria-label="Zoom in"
              className="rounded-full p-2 transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ZoomIn size={19} />
            </button>

            <span className="mx-1 h-5 w-px bg-white/20" />

            <button
              type="button"
              onClick={resetZoom}
              aria-label="Reset zoom"
              className="rounded-full p-2 transition hover:bg-white/15"
            >
              <RotateCcw size={18} />
            </button>
          </div>

          <p className="absolute bottom-20 text-xs text-white/60">
            {activeIndex + 1} / {screenshots.length}
          </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
