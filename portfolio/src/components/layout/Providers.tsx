"use client";

/* ──────────────────────────────────────────────
 * Providers
 * Wraps the app with ThemeProvider for
 * dark/light mode support.
 * ────────────────────────────────────────────── */

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      {children}
    </ThemeProvider>
  );
}
