"use client";

/* ──────────────────────────────────────────────
 * Navbar
 * Fixed navigation bar with scroll effect,
 * mobile menu, and hydration-safe theme toggle.
 * ────────────────────────────────────────────── */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { IconSun, IconMoon, IconMenu2, IconX } from "@tabler/icons-react";
import { navLinks, siteConfig } from "@/data/site-data";
import { scrollToSection } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    scrollToSection(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/80 dark:bg-neutral-950/80 backdrop-blur-xl border-b border-neutral-200/50 dark:border-neutral-800/50"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 h-20 flex items-center justify-between w-full">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("#hero")}
            className="text-lg font-bold tracking-[0.15em] uppercase text-neutral-900 dark:text-white hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors cursor-pointer"
          >
            {siteConfig.name}
            <span className="text-neutral-400 dark:text-neutral-600">.</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-[13px] font-medium uppercase tracking-[0.15em] text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors duration-300 cursor-pointer"
              >
                {link.label}
              </button>
            ))}

            {/* Theme Toggle Button - Pure CSS toggle to guarantee 100% hydration match */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-9 h-9 flex items-center justify-center text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              <IconSun size={18} className="hidden dark:block" />
              <IconMoon size={18} className="block dark:hidden" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center text-neutral-900 dark:text-white cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <IconX size={22} /> : <IconMenu2 size={22} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white dark:bg-neutral-950 flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => handleNavClick(link.href)}
                  className="text-2xl font-light tracking-[0.2em] uppercase text-neutral-900 dark:text-white hover:text-neutral-500 dark:hover:text-neutral-400 transition-colors cursor-pointer"
                >
                  {link.label}
                </motion.button>
              ))}

              {/* Mobile Theme Toggle */}
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="mt-4 text-sm uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 flex items-center gap-2 cursor-pointer"
              >
                <span className="hidden dark:inline-flex items-center gap-2">
                  <IconSun size={16} /> Light Mode
                </span>
                <span className="inline-flex dark:hidden items-center gap-2">
                  <IconMoon size={16} /> Dark Mode
                </span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
