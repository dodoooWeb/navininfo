"use client";

/* ──────────────────────────────────────────────
 * AboutSection
 * Architectural designer profile featuring
 * authentic portrait, personal philosophy,
 * and academic background.
 * ────────────────────────────────────────────── */

import Image from "next/image";
import {
  IconDownload,
  IconMapPin,
  IconSchool,
  IconCalendar,
  IconLanguage,
  IconBrandTelegram,
  IconMail,
} from "@tabler/icons-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site-data";

export default function AboutSection() {
  const profileDetails = [
    {
      icon: <IconSchool size={18} className="text-neutral-500" />,
      label: "Education",
      value: "Norton University (4th Year)",
      sub: "Bachelor of Architecture & Urbanism",
    },
    {
      icon: <IconCalendar size={18} className="text-neutral-500" />,
      label: "Date of Birth",
      value: "20 December 2004",
      sub: "Phnom Penh, Cambodia",
    },
    {
      icon: <IconMapPin size={18} className="text-neutral-500" />,
      label: "Current Location",
      value: "Phnom Penh, Cambodia",
      sub: "Open to Local & International Internships",
    },
    {
      icon: <IconLanguage size={18} className="text-neutral-500" />,
      label: "Languages",
      value: "Khmer (Native) & English",
      sub: "Bilingual communication",
    },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full">
        <SectionHeading
          label="Profile"
          title="Architectural Philosophy"
          description="Merging sustainable research, vernacular Khmer sensitivity, and modern building systems into thoughtful spatial design."
        />

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Portrait & Badge */}
          <div className="lg:col-span-5">
            <AnimatedSection delay={0.2}>
              <div className="relative group">
                {/* Frame border accent */}
                <div className="absolute -inset-2 border border-neutral-300 dark:border-neutral-800 -z-10 translate-x-2 translate-y-2 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-500" />
                
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                  <Image
                    src="/images/portfolio/navin_portrait.jpg"
                    alt="Chheang Navin - Architecture Student"
                    fill
                    className="object-cover object-top filter grayscale contrast-110 hover:grayscale-0 transition-all duration-700"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent opacity-90" />
                  
                  {/* Overlay Name Caption */}
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="text-xs uppercase tracking-[0.25em] text-neutral-300">
                      Architecture Student
                    </p>
                    <h3 className="text-2xl font-bold tracking-tight uppercase font-['Outfit'] mt-1">
                      {siteConfig.fullName}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-0.5">
                      Norton University · Phnom Penh
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct PDF Download Action */}
              <div className="mt-8">
                <a
                  href={siteConfig.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Chheang_Navin_Architecture_Portfolio.pdf"
                  className="w-full py-4 px-6 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-sm"
                >
                  <IconDownload size={18} />
                  Download Full Portfolio PDF
                </a>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column: Statement, Details, and Contacts */}
          <div className="lg:col-span-7 space-y-8">
            <AnimatedSection delay={0.3}>
              <div className="space-y-5 text-neutral-700 dark:text-neutral-300 text-base md:text-lg leading-relaxed font-light">
                <p className="text-xl md:text-2xl font-normal text-neutral-900 dark:text-white leading-snug">
                  &ldquo;Hello, my name is <strong className="font-semibold">{siteConfig.fullName}</strong>. I am a fourth-year architecture student at Norton University.&rdquo;
                </p>

                <p>
                  As an architecture student, I have devoted my studies to architectural theory,
                  rigorous studio design, contextual research, and advanced building systems.
                  I am particularly passionate about the advancement of <strong className="text-neutral-900 dark:text-white font-medium">sustainable development</strong> and
                  aspire to contribute innovative, environmentally responsible design solutions that respect our tropical climate and cultural heritage.
                </p>

                <p>
                  My ultimate goal is to continuously gain deeper knowledge, hands-on construction experience,
                  and learn from mentors around me—enabling me to articulate ideas clearly, respectfully, and
                  meaningfully through architecture.
                </p>
              </div>
            </AnimatedSection>

            {/* Quick Metadata Grid */}
            <AnimatedSection delay={0.4}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                {profileDetails.map((item, i) => (
                  <div
                    key={i}
                    className="p-5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 hover:border-neutral-400 dark:hover:border-neutral-700 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {item.icon}
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                        {item.label}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                      {item.value}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Direct Contact Links */}
            <AnimatedSection delay={0.5}>
              <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-medium uppercase tracking-[0.15em]">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <IconMail size={16} />
                  {siteConfig.email}
                </a>

                <a
                  href="https://t.me/+85589214251"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  <IconBrandTelegram size={16} />
                  Telegram: +855 89 214 251
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
