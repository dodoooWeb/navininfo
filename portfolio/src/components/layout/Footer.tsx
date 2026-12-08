"use client";

/* ──────────────────────────────────────────────
 * Footer
 * Architectural footer with navigation,
 * Telegram/Email channels, and copyright.
 * ────────────────────────────────────────────── */

import { motion } from "framer-motion";
import {
  IconBrandTelegram,
  IconMail,
  IconFileText,
  IconArrowUp,
} from "@tabler/icons-react";
import { siteConfig, navLinks } from "@/data/site-data";
import { scrollToSection } from "@/lib/utils";

const socialIcons: Record<string, React.ReactNode> = {
  Telegram: <IconBrandTelegram size={18} />,
  Email: <IconMail size={18} />,
  "Portfolio PDF": <IconFileText size={18} />,
};

export default function Footer() {
  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    scrollToSection(id);
  };

  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 overflow-hidden w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand & Studio Identity */}
          <div>
            <h3 className="text-lg font-bold tracking-[0.15em] uppercase text-neutral-900 dark:text-white font-['Outfit']">
              {siteConfig.fullName}
            </h3>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-500 mt-1">
              {siteConfig.profession}
            </p>
            <p className="mt-4 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-xs font-light">
              Norton University · Bachelor of Architecture & Urbanism (2023–Present).
              Phnom Penh, Cambodia.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400 dark:text-neutral-500 mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-xs uppercase tracking-wider text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Communication Channels */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400 dark:text-neutral-500 mb-6">
              Connect & Portfolio
            </h4>
            <div className="flex gap-3">
              {siteConfig.socials.map((social) => (
                <motion.a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  className="w-10 h-10 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white hover:border-neutral-900 dark:hover:border-white transition-colors"
                  aria-label={social.platform}
                  title={social.platform}
                >
                  {socialIcons[social.platform] || <IconMail size={18} />}
                </motion.a>
              ))}
            </div>
            <p className="mt-6 text-xs text-neutral-600 dark:text-neutral-400">
              {siteConfig.email}
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              Telegram / Tel: {siteConfig.phone}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-neutral-200 dark:border-neutral-800 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-500 dark:text-neutral-500 tracking-wider">
            © 2026 {siteConfig.fullName}. Architectural Portfolio. All rights reserved.
          </p>

          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <IconArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
