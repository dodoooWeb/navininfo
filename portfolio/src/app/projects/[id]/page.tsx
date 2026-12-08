import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  IconArrowLeft,
  IconArrowRight,
  IconMapPin,
  IconCalendar,
  IconCompass,
  IconCheck,
  IconDownload,
} from "@tabler/icons-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { projects, siteConfig } from "@/data/site-data";
import ProjectDetailClient from "./ProjectDetailClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return {
      title: "Project Not Found | " + siteConfig.name,
    };
  }

  return {
    title: `${project.title} — ${project.subtitle} | ${siteConfig.fullName}`,
    description: project.description,
    openGraph: {
      title: `${project.title} | ${siteConfig.fullName}`,
      description: project.description,
      images: [{ url: project.image }],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { id } = await params;
  const projectIndex = projects.findIndex((p) => p.id === id);

  if (projectIndex === -1) {
    notFound();
  }

  const project = projects[projectIndex];
  const prevProject =
    projectIndex > 0 ? projects[projectIndex - 1] : projects[projects.length - 1];
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : projects[0];

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-28 pb-24 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white w-full max-w-full overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 w-full">
          {/* Top Breadcrumb & Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-neutral-200 dark:border-neutral-800">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
            >
              <IconArrowLeft size={16} />
              Back to All Projects
            </Link>

            <div className="flex items-center gap-3 text-xs text-neutral-500 font-mono">
              <span className="px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 font-bold text-neutral-900 dark:text-white">
                PROJECT {project.number}
              </span>
              <span>/</span>
              <span>03</span>
            </div>
          </div>

          {/* Project Title Header */}
          <div className="mb-12">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
                {project.category}
              </span>
              <span className="text-neutral-300 dark:text-neutral-700">·</span>
              <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                {project.semester}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight uppercase font-['Outfit'] leading-[1.05]">
              {project.title}
            </h1>

            <p className="mt-3 text-base sm:text-xl text-neutral-600 dark:text-neutral-400 font-light">
              {project.subtitle}
            </p>

            {/* Quick Meta Badges */}
            <div className="mt-6 flex flex-wrap items-center gap-6 text-xs text-neutral-600 dark:text-neutral-400">
              {project.location && (
                <div className="flex items-center gap-1.5">
                  <IconMapPin size={16} className="text-neutral-400" />
                  <span>{project.location}</span>
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <IconCalendar size={16} className="text-neutral-400" />
                <span>{project.semester}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <IconCompass size={16} className="text-neutral-400" />
                <span>Norton University</span>
              </div>
            </div>
          </div>

          {/* Interactive Client Gallery & Sheet Viewer */}
          <ProjectDetailClient project={project} />

          {/* Architectural Narrative & Concept Section */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 border-t border-neutral-200 dark:border-neutral-800">
            {/* Overview & Design Statement */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400 mb-3 block">
                  Design Overview
                </span>
                <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed font-light">
                  {project.description}
                </p>
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400 mb-3 block">
                  Form & Concept Philosophy
                </span>
                <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed font-light">
                  {project.concept}
                </p>
              </div>

              {/* Highlights */}
              {project.highlights && (
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400 mb-4 block">
                    Key Architectural Features
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.highlights.map((highlight, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-start gap-3"
                      >
                        <IconCheck size={16} className="text-neutral-900 dark:text-white shrink-0 mt-0.5" />
                        <span className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Specifications Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 sm:p-8 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 space-y-6">
                <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-900 dark:text-white font-['Outfit'] pb-4 border-b border-neutral-200 dark:border-neutral-800">
                  Project Specifications
                </h3>

                <div className="space-y-4 text-xs">
                  <div>
                    <span className="text-neutral-500 uppercase tracking-wider block mb-1">
                      Academic Level
                    </span>
                    <span className="font-semibold text-neutral-900 dark:text-white">
                      {project.semester}
                    </span>
                  </div>

                  <div>
                    <span className="text-neutral-500 uppercase tracking-wider block mb-1">
                      Institution
                    </span>
                    <span className="font-semibold text-neutral-900 dark:text-white">
                      Norton University, Phnom Penh
                    </span>
                  </div>

                  <div>
                    <span className="text-neutral-500 uppercase tracking-wider block mb-1">
                      Typology
                    </span>
                    <span className="font-semibold text-neutral-900 dark:text-white">
                      {project.category}
                    </span>
                  </div>

                  {project.location && (
                    <div>
                      <span className="text-neutral-500 uppercase tracking-wider block mb-1">
                        Location
                      </span>
                      <span className="font-semibold text-neutral-900 dark:text-white">
                        {project.location}
                      </span>
                    </div>
                  )}

                  <div>
                    <span className="text-neutral-500 uppercase tracking-wider block mb-2">
                      Tools & Software
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-[11px] font-medium bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
                  <a
                    href={siteConfig.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Chheang_Navin_Architecture_Portfolio.pdf"
                    className="w-full py-3 px-4 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors shadow-sm"
                  >
                    <IconDownload size={16} />
                    Download Full PDF
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Next / Previous Project Navigation */}
          <div className="mt-20 pt-10 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Link
              href={`/projects/${prevProject.id}`}
              className="p-6 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors group flex items-center justify-between"
            >
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors flex items-center gap-1 mb-1">
                  <IconArrowLeft size={12} />
                  Previous Project
                </span>
                <p className="text-base font-bold text-neutral-900 dark:text-white font-['Outfit']">
                  {prevProject.number}. {prevProject.title}
                </p>
                <p className="text-xs text-neutral-500 mt-0.5">
                  {prevProject.subtitle}
                </p>
              </div>
            </Link>

            <Link
              href={`/projects/${nextProject.id}`}
              className="p-6 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors group flex items-center justify-between sm:text-right"
            >
              <div className="sm:ml-auto">
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors flex items-center gap-1 sm:justify-end mb-1">
                  Next Project
                  <IconArrowRight size={12} />
                </span>
                <p className="text-base font-bold text-neutral-900 dark:text-white font-['Outfit']">
                  {nextProject.number}. {nextProject.title}
                </p>
                <p className="text-xs text-neutral-500 mt-0.5">
                  {nextProject.subtitle}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
