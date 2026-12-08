"use client";

/* ──────────────────────────────────────────────
 * ExperienceSection (Academic & Honors)
 * Education timeline, studio milestones, and
 * architectural achievements/certifications.
 * ────────────────────────────────────────────── */

import { motion } from "framer-motion";
import { IconSchool, IconAward, IconCertificate, IconBuildingArch } from "@tabler/icons-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedSection from "@/components/ui/AnimatedSection";
import { education, achievements } from "@/data/site-data";

export default function ExperienceSection() {
  return (
    <section
      id="academic"
      className="py-24 md:py-32 bg-neutral-50 dark:bg-neutral-900/40 border-b border-neutral-200 dark:border-neutral-900 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full">
        <SectionHeading
          label="Credentials"
          title="Education & Achievements"
          description="Academic foundation in architecture and urbanism, coupled with heritage conservation certifications and competition honors."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Education Timeline */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-neutral-900 text-white dark:bg-white dark:text-neutral-950">
                <IconSchool size={20} />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-neutral-900 dark:text-white font-['Outfit']">
                Education History
              </h3>
            </div>

            <div className="relative pl-6 border-l-2 border-neutral-300 dark:border-neutral-800 space-y-10">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="relative group"
                >
                  {/* Dot */}
                  <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 border-2 border-neutral-900 dark:border-white bg-white dark:bg-neutral-950 group-hover:scale-125 transition-transform" />

                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500 mb-1">
                    {edu.period}
                  </span>

                  <h4 className="text-lg font-bold text-neutral-900 dark:text-white font-['Outfit']">
                    {edu.institution}
                  </h4>

                  <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mt-0.5">
                    {edu.degree}
                  </p>

                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                    {edu.location}
                  </p>

                  {edu.description && (
                    <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">
                      {edu.description}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Honors & Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-neutral-900 text-white dark:bg-white dark:text-neutral-950">
                <IconAward size={20} />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-neutral-900 dark:text-white font-['Outfit']">
                Honors & Certifications
              </h3>
            </div>

            <div className="space-y-4">
              {achievements.map((ach, i) => (
                <motion.div
                  key={ach.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 text-neutral-700 dark:text-neutral-300 shrink-0">
                        <IconCertificate size={20} />
                      </div>
                      <div>
                        <h4 className="text-sm md:text-base font-bold text-neutral-900 dark:text-white font-['Outfit']">
                          {ach.title}
                        </h4>
                        <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">
                          {ach.description}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 px-2.5 py-1 text-[11px] font-mono font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                      {ach.year}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quote / Dedication */}
            <AnimatedSection delay={0.4}>
              <div className="mt-8 p-6 border-l-2 border-neutral-900 dark:border-white bg-white/60 dark:bg-neutral-900/60">
                <div className="flex items-center gap-2 text-neutral-400 mb-2">
                  <IconBuildingArch size={18} />
                  <span className="text-[10px] uppercase tracking-[0.25em]">
                    Design Aspiration
                  </span>
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 italic leading-relaxed">
                  &ldquo;Striving to merge classical Khmer spatial harmony with sustainable, climate-responsive tropical modernism.&rdquo;
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
