"use client";

/* ──────────────────────────────────────────────
 * ProjectDetailClient
 * Interactive architectural sheet & render viewer
 * with category filters, fullscreen zoom, and thumbnails.
 * ────────────────────────────────────────────── */

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import {
  IconChevronLeft,
  IconChevronRight,
  IconMaximize,
  IconX,
} from "@tabler/icons-react";
import type { Project } from "@/types";

interface Props {
  project: Project;
}

export default function ProjectDetailClient({ project }: Props) {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const filterOptions = [
    { key: "all", label: `All Sheets (${project.gallery.length})` },
    {
      key: "render",
      label: `3D Renders (${project.gallery.filter((g) => g.type === "render").length})`,
    },
    {
      key: "drawing",
      label: `Drawings & Plans (${project.gallery.filter((g) => g.type === "drawing").length})`,
    },
    {
      key: "concept",
      label: `Concept & Form (${project.gallery.filter((g) => g.type === "concept").length})`,
    },
    {
      key: "site",
      label: `Site & Context (${project.gallery.filter((g) => g.type === "site" || g.type === "history").length})`,
    },
  ].filter((opt) => opt.key === "all" || !opt.label.includes("(0)"));

  const filteredGallery =
    activeFilter === "all"
      ? project.gallery
      : project.gallery.filter((item) => {
          if (activeFilter === "site") return item.type === "site" || item.type === "history";
          return item.type === activeFilter;
        });

  const currentSheet = filteredGallery[activeIndex] || filteredGallery[0];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % filteredGallery.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? filteredGallery.length - 1 : prev - 1
    );
  };

  return (
    <div className="w-full space-y-6">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-4">
        {filterOptions.map((filter) => (
          <button
            key={filter.key}
            onClick={() => {
              setActiveFilter(filter.key);
              setActiveIndex(0);
            }}
            className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] transition-all cursor-pointer ${
              activeFilter === filter.key
                ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-sm"
                : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Main Large Sheet Display */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[680px] bg-neutral-950 border border-neutral-200 dark:border-neutral-800 overflow-hidden flex items-center justify-center group">
        {currentSheet && (
          <Image
            src={currentSheet.image}
            alt={currentSheet.title}
            fill
            className="object-contain"
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        )}

        {/* Prev / Next Buttons */}
        {filteredGallery.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/60 hover:bg-black/90 text-white rounded-full flex items-center justify-center transition-all cursor-pointer backdrop-blur-sm opacity-80 group-hover:opacity-100"
              aria-label="Previous sheet"
            >
              <IconChevronLeft size={22} />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/60 hover:bg-black/90 text-white rounded-full flex items-center justify-center transition-all cursor-pointer backdrop-blur-sm opacity-80 group-hover:opacity-100"
              aria-label="Next sheet"
            >
              <IconChevronRight size={22} />
            </button>
          </>
        )}

        {/* Fullscreen Button */}
        <button
          onClick={() => setIsFullscreen(true)}
          className="absolute top-4 right-4 p-2.5 bg-black/60 hover:bg-black/90 text-white rounded-full transition-all cursor-pointer backdrop-blur-sm flex items-center gap-1.5 text-xs uppercase tracking-wider"
          aria-label="View Fullscreen"
          title="Fullscreen Sheet"
        >
          <IconMaximize size={16} />
          <span className="hidden sm:inline">Zoom</span>
        </button>

        {/* Bottom Caption Overlay */}
        <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 bg-gradient-to-t from-black/95 via-black/75 to-transparent text-white flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] px-2 py-0.5 bg-white/20 backdrop-blur-sm text-white">
                SHEET {activeIndex + 1} OF {filteredGallery.length}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-neutral-400">
                {currentSheet?.type.toUpperCase()}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-white font-['Outfit']">
              {currentSheet?.title}
            </h3>
            {currentSheet?.caption && (
              <p className="text-xs text-neutral-300 mt-1 max-w-2xl font-light">
                {currentSheet.caption}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Thumbnails Row */}
      <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {filteredGallery.map((sheet, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`relative w-24 sm:w-32 aspect-[16/10] shrink-0 border-2 overflow-hidden transition-all cursor-pointer ${
              activeIndex === index
                ? "border-neutral-900 dark:border-white scale-102 shadow-md"
                : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            <Image
              src={sheet.image}
              alt={sheet.title}
              fill
              className="object-cover"
              sizes="128px"
            />
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {isFullscreen && currentSheet && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8 backdrop-blur-md">
            <button
              onClick={() => setIsFullscreen(false)}
              className="absolute top-6 right-6 p-3 text-white hover:text-neutral-400 transition-colors z-20 cursor-pointer"
              aria-label="Close fullscreen"
            >
              <IconX size={28} />
            </button>

            <div className="relative w-full h-full max-w-7xl max-h-[90vh] flex items-center justify-center">
              <Image
                src={currentSheet.image}
                alt={currentSheet.title}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />

              {filteredGallery.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all cursor-pointer"
                    aria-label="Previous sheet"
                  >
                    <IconChevronLeft size={24} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all cursor-pointer"
                    aria-label="Next sheet"
                  >
                    <IconChevronRight size={24} />
                  </button>
                </>
              )}

              <div className="absolute bottom-4 left-4 right-4 text-center bg-black/70 py-2 px-4 text-white text-xs backdrop-blur-sm max-w-xl mx-auto">
                <span className="font-bold">{currentSheet.title}</span> —{" "}
                <span className="text-neutral-400">{currentSheet.caption}</span>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
