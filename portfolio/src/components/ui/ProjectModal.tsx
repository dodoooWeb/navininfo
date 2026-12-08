"use client";

/* ──────────────────────────────────────────────
 * ProjectModal
 * High-end architectural project drawer / lightbox
 * displaying concept diagrams, floor plans,
 * elevations, and photorealistic 3D renders.
 * ────────────────────────────────────────────── */

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  IconX,
  IconMapPin,
  IconCalendar,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconCompass,
} from "@tabler/icons-react";
import type { Project, ProjectGalleryItem } from "@/types";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [prevProjectId, setPrevProjectId] = useState<string | undefined>(project?.id);

  if (project?.id !== prevProjectId) {
    setPrevProjectId(project?.id);
    setActiveImageIndex(0);
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentItem: ProjectGalleryItem | undefined =
    project.gallery[activeImageIndex];

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev + 1) % project.gallery.length);
  };

  const handlePrev = () => {
    setActiveImageIndex((prev) =>
      prev === 0 ? project.gallery.length - 1 : prev - 1
    );
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-neutral-950/90 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
          className="relative z-10 w-full max-w-6xl max-h-[92vh] bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header Bar */}
          <div className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between shrink-0 bg-neutral-50 dark:bg-neutral-900">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold px-2 py-0.5 bg-neutral-900 text-white dark:bg-white dark:text-neutral-950">
                PROJECT {project.number}
              </span>
              <div>
                <h3 className="text-base sm:text-lg font-bold tracking-tight text-neutral-900 dark:text-white font-['Outfit']">
                  {project.title}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {project.subtitle} · {project.semester}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <IconX size={22} />
            </button>
          </div>

          {/* Modal Body - Scrollable */}
          <div className="flex-1 overflow-y-auto">
            {/* Gallery Viewer Hero */}
            <div className="relative bg-neutral-950 aspect-[16/10] sm:aspect-[16/9] w-full max-h-[550px] overflow-hidden flex items-center justify-center">
              {currentItem && (
                <Image
                  src={currentItem.image}
                  alt={currentItem.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  priority
                />
              )}

              {/* Prev / Next controls */}
              {project.gallery.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/60 hover:bg-black/90 text-white rounded-full flex items-center justify-center transition-colors cursor-pointer backdrop-blur-sm"
                    aria-label="Previous sheet"
                  >
                    <IconChevronLeft size={22} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/60 hover:bg-black/90 text-white rounded-full flex items-center justify-center transition-colors cursor-pointer backdrop-blur-sm"
                    aria-label="Next sheet"
                  >
                    <IconChevronRight size={22} />
                  </button>
                </>
              )}

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                    Sheet {activeImageIndex + 1} of {project.gallery.length} ·{" "}
                    {currentItem?.type.toUpperCase()}
                  </span>
                  <p className="text-sm font-medium text-white">
                    {currentItem?.title}
                  </p>
                  {currentItem?.caption && (
                    <p className="text-xs text-neutral-300 mt-0.5 max-w-2xl line-clamp-2">
                      {currentItem.caption}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Thumbnail Navigation Bar */}
            <div className="p-3 bg-neutral-100 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 flex gap-2 overflow-x-auto">
              {project.gallery.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-24 h-16 shrink-0 overflow-hidden border-2 transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? "border-neutral-900 dark:border-white scale-105"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </button>
              ))}
            </div>

            {/* Project Content Breakdown */}
            <div className="p-6 md:p-10 space-y-8">
              {/* Meta bar */}
              <div className="flex flex-wrap items-center gap-6 text-xs text-neutral-600 dark:text-neutral-400 pb-6 border-b border-neutral-200 dark:border-neutral-800">
                {project.location && (
                  <div className="flex items-center gap-2">
                    <IconMapPin size={16} className="text-neutral-400" />
                    <span>{project.location}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <IconCalendar size={16} className="text-neutral-400" />
                  <span>{project.semester}</span>
                </div>
                <div className="flex items-center gap-2">
                  <IconCompass size={16} className="text-neutral-400" />
                  <span>{project.category}</span>
                </div>
              </div>

              {/* Grid: Description & Concept */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-3">
                    Project Overview
                  </h4>
                  <p className="text-sm md:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-light">
                    {project.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-3">
                    Concept & Form Philosophy
                  </h4>
                  <p className="text-sm md:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed font-light">
                    {project.concept}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              {project.highlights && (
                <div className="pt-4">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-4">
                    Architectural Key Features
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.highlights.map((h, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 p-3 bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200 dark:border-neutral-800"
                      >
                        <IconCheck size={16} className="text-neutral-900 dark:text-white shrink-0 mt-0.5" />
                        <span className="text-xs text-neutral-700 dark:text-neutral-300">
                          {h}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Software / Tools Tags */}
              <div className="pt-2">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-3">
                  Software & Methods Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
