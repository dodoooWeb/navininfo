"use client";

/* ──────────────────────────────────────────────
 * LogoMarquee
 * Infinite horizontal scrolling marquee for
 * architectural software, tools, and studio credentials.
 * Modern monochrome luxury studio aesthetic.
 * ────────────────────────────────────────────── */

import {
  IconCompass,
  IconCube,
  IconSparkles,
  IconSunFilled,
  IconPhoto,
  IconSchool,
  IconBuildingArch,
  IconLeaf,
  IconMapPin,
  IconColumns,
} from "@tabler/icons-react";

interface MarqueeItem {
  name: string;
  category: string;
  icon: React.ReactNode;
}

const marqueeItems: MarqueeItem[] = [
  {
    name: "AutoCAD 2D",
    category: "Technical Drafting",
    icon: <IconCompass size={18} className="text-neutral-900 dark:text-white" />,
  },
  {
    name: "SketchUp 3D",
    category: "Spatial Modeling",
    icon: <IconCube size={18} className="text-neutral-900 dark:text-white" />,
  },
  {
    name: "D5 Render",
    category: "Real-Time Raytracing",
    icon: <IconSparkles size={18} className="text-neutral-900 dark:text-white" />,
  },
  {
    name: "Chaos V-Ray",
    category: "Photorealistic Light",
    icon: <IconSunFilled size={18} className="text-neutral-900 dark:text-white" />,
  },
  {
    name: "Adobe Photoshop",
    category: "Post-Production",
    icon: <IconPhoto size={18} className="text-neutral-900 dark:text-white" />,
  },
  {
    name: "Norton University",
    category: "Architecture & Urbanism",
    icon: <IconSchool size={18} className="text-neutral-900 dark:text-white" />,
  },
  {
    name: "Sustainable Design",
    category: "Passive Cooling",
    icon: <IconLeaf size={18} className="text-neutral-900 dark:text-white" />,
  },
  {
    name: "Khmer Architecture",
    category: "Heritage & Proportion",
    icon: <IconBuildingArch size={18} className="text-neutral-900 dark:text-white" />,
  },
  {
    name: "Phnom Penh Context",
    category: "Urban Regeneration",
    icon: <IconMapPin size={18} className="text-neutral-900 dark:text-white" />,
  },
  {
    name: "Structural Systems",
    category: "Building Technology",
    icon: <IconColumns size={18} className="text-neutral-900 dark:text-white" />,
  },
];

export default function LogoMarquee() {
  return (
    <section className="relative w-full overflow-hidden border-y border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-neutral-950 py-6 select-none">
      {/* Side gradient fades */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-neutral-100 dark:from-neutral-950 to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-neutral-100 dark:from-neutral-950 to-transparent z-10" />

      {/* Marquee Track */}
      <div className="flex w-full overflow-hidden">
        <div className="animate-marquee flex items-center gap-6 sm:gap-10 shrink-0">
          {marqueeItems.concat(marqueeItems).map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-5 py-2.5 bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shrink-0 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
            >
              <div className="p-1.5 bg-neutral-100 dark:bg-neutral-800 shrink-0">
                {item.icon}
              </div>
              <div className="flex flex-col">
                <span className="text-xs sm:text-sm font-bold tracking-tight text-neutral-900 dark:text-white font-['Outfit'] uppercase">
                  {item.name}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
