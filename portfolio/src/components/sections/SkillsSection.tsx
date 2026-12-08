"use client";

/* ──────────────────────────────────────────────
 * SkillsSection
 * Architectural software proficiency & professional skills
 * based directly on Chheang Navin's portfolio.
 * ────────────────────────────────────────────── */

import { motion } from "framer-motion";
import {
  IconCompass,
  IconCube,
  IconSparkles,
  IconSunFilled,
  IconPhoto,
  IconPresentation,
  IconFileText,
  IconUsers,
  IconCheck,
  IconLanguage,
} from "@tabler/icons-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import {
  softwareSkills,
  professionalSkills,
  languages,
} from "@/data/site-data";

const skillIcons: Record<string, React.ReactNode> = {
  "AutoCAD 2D": <IconCompass size={18} />,
  SketchUp: <IconCube size={18} />,
  "D5 Render": <IconSparkles size={18} />,
  "V-Ray Render": <IconSunFilled size={18} />,
  "Adobe Photoshop": <IconPhoto size={18} />,
  "MS PowerPoint": <IconPresentation size={18} />,
  "MS Word": <IconFileText size={18} />,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-24 md:py-32 bg-white dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-900 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full">
        <SectionHeading
          label="Competencies"
          title="Software & Professional Skills"
          description="Proficiency in computer-aided drafting, 3D architectural modeling, real-time raytracing, and studio collaboration."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Software Proficiency */}
          <div className="lg:col-span-7">
            <AnimatedSection delay={0.2}>
              <div className="border border-neutral-200 dark:border-neutral-800 p-6 md:p-8 bg-neutral-50/50 dark:bg-neutral-900/20">
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-200 dark:border-neutral-800">
                  <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-900 dark:text-white font-['Outfit']">
                    Architectural & Design Software
                  </h3>
                  <span className="text-[11px] text-neutral-500 uppercase tracking-widest">
                    Proficiency Index
                  </span>
                </div>

                <div className="space-y-6">
                  {softwareSkills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * index }}
                      className="group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-neutral-700 dark:text-neutral-300">
                            {skillIcons[skill.name] || <IconCompass size={18} />}
                          </span>
                          <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-xs font-mono font-medium text-neutral-500">
                          {skill.rating} / 10
                        </span>
                      </div>

                      {/* Dot Rating Bar (Inspired by the PDF) */}
                      <div className="flex items-center gap-1.5 py-1">
                        {Array.from({ length: 10 }).map((_, dotIndex) => (
                          <div
                            key={dotIndex}
                            className={`h-2.5 flex-1 transition-colors duration-300 rounded-[2px] ${
                              dotIndex < skill.rating
                                ? "bg-neutral-900 dark:bg-white"
                                : "bg-neutral-200 dark:bg-neutral-800"
                            }`}
                          />
                        ))}
                      </div>

                      {skill.description && (
                        <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-1">
                          {skill.description}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column: Professional Skills & Languages */}
          <div className="lg:col-span-5 space-y-8">
            {/* Professional & Studio Skills */}
            <AnimatedSection delay={0.3}>
              <div className="border border-neutral-200 dark:border-neutral-800 p-6 md:p-8 bg-neutral-50/50 dark:bg-neutral-900/20">
                <div className="flex items-center gap-2 pb-4 mb-6 border-b border-neutral-200 dark:border-neutral-800">
                  <IconUsers size={18} className="text-neutral-600 dark:text-neutral-400" />
                  <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-900 dark:text-white font-['Outfit']">
                    Professional Skills
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {professionalSkills.map((skill, i) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.05 * i }}
                      className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center gap-2.5"
                    >
                      <IconCheck size={14} className="text-neutral-900 dark:text-white shrink-0" />
                      <span className="text-xs font-medium text-neutral-800 dark:text-neutral-200">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            {/* Languages */}
            <AnimatedSection delay={0.4}>
              <div className="border border-neutral-200 dark:border-neutral-800 p-6 md:p-8 bg-neutral-50/50 dark:bg-neutral-900/20">
                <div className="flex items-center gap-2 pb-4 mb-6 border-b border-neutral-200 dark:border-neutral-800">
                  <IconLanguage size={18} className="text-neutral-600 dark:text-neutral-400" />
                  <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-900 dark:text-white font-['Outfit']">
                    Languages
                  </h3>
                </div>

                <div className="space-y-4">
                  {languages.map((lang) => (
                    <div key={lang.name}>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-semibold text-neutral-900 dark:text-white uppercase tracking-wider">
                          {lang.name}
                        </span>
                        <span className="text-neutral-500 font-mono">
                          {lang.level}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {Array.from({ length: 10 }).map((_, dotIndex) => (
                          <div
                            key={dotIndex}
                            className={`h-2 flex-1 rounded-[1px] ${
                              dotIndex < lang.rating
                                ? "bg-neutral-900 dark:bg-white"
                                : "bg-neutral-200 dark:bg-neutral-800"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
