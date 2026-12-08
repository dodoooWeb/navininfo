"use client";

/* ──────────────────────────────────────────────
 * SectionHeading
 * Consistent heading component for sections
 * with animated underline and label.
 * ────────────────────────────────────────────── */

import AnimatedSection from "./AnimatedSection";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** Use 'dark' for sections with a permanently dark background (e.g. Contact). */
  variant?: "default" | "dark";
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "left",
  variant = "default",
}: SectionHeadingProps) {
  const isDark = variant === "dark";

  const labelColor = isDark
    ? "text-neutral-400"
    : "text-neutral-500 dark:text-neutral-400";

  const titleColor = isDark
    ? "text-white"
    : "text-neutral-900 dark:text-white";

  const lineColor = isDark
    ? "bg-white"
    : "bg-neutral-900 dark:bg-white";

  const descColor = isDark
    ? "text-neutral-400"
    : "text-neutral-600 dark:text-neutral-400";

  return (
    <AnimatedSection
      className={`mb-16 md:mb-20 ${
        align === "center" ? "text-center" : "text-left"
      }`}
    >
      {/* Section label */}
      <span className={`inline-block text-xs font-medium uppercase tracking-[0.3em] ${labelColor} mb-4`}>
        {label}
      </span>

      {/* Title */}
      <h2 className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight ${titleColor} font-['Outfit']`}>
        {title}
      </h2>

      {/* Decorative line */}
      <div
        className={`mt-6 h-[2px] w-16 ${lineColor} ${
          align === "center" ? "mx-auto" : ""
        }`}
      />

      {/* Optional description */}
      {description && (
        <p
          className={`mt-6 text-base md:text-lg ${descColor} max-w-2xl leading-relaxed font-light ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </AnimatedSection>
  );
}
