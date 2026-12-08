"use client";

/* ──────────────────────────────────────────────
 * HeroSection
 * Full-viewport architectural hero with clean
 * typography, cover background, and quick CTAs.
 * ────────────────────────────────────────────── */

import { motion } from "framer-motion";
import Image from "next/image";
import { IconArrowDown, IconDownload, IconBuildingSkyscraper } from "@tabler/icons-react";
import { siteConfig, heroStats } from "@/data/site-data";
import { scrollToSection } from "@/lib/utils";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden pt-24"
    >
      {/* Background Architectural Render */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/portfolio/hero_studio.jpg"
          alt="Architectural studio hero facade"
          fill
          priority
          className="object-cover object-center scale-105 filter brightness-[0.4] contrast-[1.05]"
          sizes="100vw"
        />
        {/* Architectural grid overlay + gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-neutral-950/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/40 to-black/80" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full pb-16 md:pb-24">
        {/* Top Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="w-8 h-[1px] bg-neutral-400" />
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-300">
            Architectural Portfolio / 2024 — 2025
          </span>
        </motion.div>

        {/* Name Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-[6.5rem] font-bold tracking-tight text-white leading-[0.95] uppercase font-['Outfit'] break-words max-w-full"
        >
          {siteConfig.fullName}
        </motion.h1>

        {/* Subtitle / Architectural Focus */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-6 max-w-2xl"
        >
          <p className="text-base sm:text-lg md:text-xl text-neutral-300 font-light leading-relaxed">
            <span className="text-white font-medium">Fourth-Year Architecture Student</span> at{" "}
            <span className="text-white underline decoration-neutral-500 underline-offset-4">
              Norton University
            </span>
            . Aspiring to contribute innovative, environmentally responsible, and socially conscious
            architectural solutions in Cambodia and beyond.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <button
            onClick={() => scrollToSection("projects")}
            className="px-6 py-3.5 bg-white text-neutral-950 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-neutral-200 transition-colors flex items-center gap-2 cursor-pointer shadow-lg"
          >
            <IconBuildingSkyscraper size={16} />
            Explore Works
          </button>

          <a
            href={siteConfig.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Chheang_Navin_Architecture_Portfolio.pdf"
            className="px-6 py-3.5 border border-white/30 text-white text-xs font-semibold uppercase tracking-[0.2em] hover:bg-white/10 transition-colors flex items-center gap-2 backdrop-blur-sm"
          >
            <IconDownload size={16} />
            Download Portfolio (PDF)
          </a>
        </motion.div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-12"
        >
          {heroStats.map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-2xl md:text-3xl font-bold text-white tracking-tight font-['Outfit']">
                {stat.value}
              </span>
              <span className="mt-1 text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          onClick={() => scrollToSection("about")}
          className="absolute right-4 sm:right-6 md:right-12 bottom-16 hidden lg:flex flex-col items-center gap-2 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          aria-label="Scroll to profile section"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] [writing-mode:vertical-lr]">
            Scroll Down
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <IconArrowDown size={18} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
