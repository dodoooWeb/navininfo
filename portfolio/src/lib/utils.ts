/* ──────────────────────────────────────────────
 * Utility Functions
 * ────────────────────────────────────────────── */

/**
 * Merge class names conditionally.
 * Filters out falsy values and joins with a space.
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Smooth scroll to a section by ID.
 */
export function scrollToSection(id: string): void {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * Format a number with a suffix (e.g., 1000 -> "1K+").
 */
export function formatNumber(num: number): string {
  if (num >= 1000) {
    return `${(num / 1000).toFixed(0)}K+`;
  }
  return `${num}+`;
}
