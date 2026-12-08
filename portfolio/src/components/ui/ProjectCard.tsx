"use client";

/* ──────────────────────────────────────────────
 * ProjectCard
 * Architecture project card linking directly to
 * dedicated detail page /projects/[id] with
 * option for quick sheets preview.
 * ────────────────────────────────────────────── */

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight, IconPhoto, IconEye } from "@tabler/icons-react";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export default function ProjectCard({
  project,
  index,
  onSelect,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.25, 0.4, 0.25, 1],
      }}
      className="group relative border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden flex flex-col hover:border-neutral-400 dark:hover:border-neutral-600 transition-all duration-300 w-full"
    >
      {/* Primary Link wrapping image */}
      <Link href={`/projects/${project.id}`} className="block relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-950">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Gradient Shadow */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-10">
          <span className="text-xs font-mono font-bold tracking-wider px-2.5 py-1 bg-neutral-900/90 text-white backdrop-blur-md">
            PROJECT {project.number}
          </span>
          <span className="text-[11px] font-medium tracking-widest uppercase px-2.5 py-1 bg-black/60 backdrop-blur-md text-neutral-300">
            {project.semester}
          </span>
        </div>

        {/* Hover View Actions Overlay */}
        <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 p-4 text-white z-20">
          <span className="px-4 py-2 bg-white text-neutral-950 text-xs font-semibold uppercase tracking-[0.2em] flex items-center gap-2 shadow-lg">
            <span>View Project Detail Page</span>
            <IconArrowUpRight size={16} />
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onSelect(project);
            }}
            className="px-3.5 py-1.5 bg-neutral-900/80 hover:bg-neutral-900 text-neutral-200 hover:text-white border border-white/20 text-[11px] uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <IconEye size={14} />
            Quick Sheet Preview ({project.gallery.length})
          </button>
        </div>
      </Link>

      {/* Info Container */}
      <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
        <div>
          {/* Subtitle / Category */}
          <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-2">
            <span>{project.category}</span>
            <span className="text-[10px] text-neutral-400 flex items-center gap-1">
              <IconPhoto size={12} />
              {project.gallery.length} sheets
            </span>
          </div>

          {/* Title */}
          <Link href={`/projects/${project.id}`} className="block group/title">
            <h3 className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-white group-hover/title:text-neutral-600 dark:group-hover/title:text-neutral-300 transition-colors font-['Outfit'] flex items-center justify-between">
              {project.title}
              <IconArrowUpRight
                size={20}
                className="text-neutral-400 group-hover/title:text-neutral-900 dark:group-hover/title:text-white group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-transform"
              />
            </h3>
          </Link>

          <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium mt-1">
            {project.subtitle}
          </p>

          {/* Description */}
          <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3 font-light">
            {project.description}
          </p>
        </div>

        {/* Bottom Bar: Action link & Tags */}
        <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-[11px] font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className="px-2 py-0.5 text-[11px] font-medium text-neutral-400">
                +{project.tags.length - 4}
              </span>
            )}
          </div>

          <Link
            href={`/projects/${project.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-900 dark:text-white hover:underline underline-offset-4 pt-1"
          >
            <span>Open Dedicated Project Page</span>
            <IconArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
