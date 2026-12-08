/* ──────────────────────────────────────────────
 * Portfolio Type Definitions
 * Tailored for Architectural Portfolio
 * ────────────────────────────────────────────── */

export interface NavLink {
  label: string;
  href: string;
}

export interface ProjectGalleryItem {
  title: string;
  image: string;
  type: "render" | "drawing" | "concept" | "site" | "history";
  caption?: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  semester: string;
  location?: string;
  description: string;
  concept: string;
  image: string;
  tags: string[];
  featured?: boolean;
  gallery: ProjectGalleryItem[];
  highlights?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  status?: string;
  description?: string;
}

export interface Achievement {
  id: string;
  title: string;
  year: string;
  description: string;
}

export interface SoftwareSkill {
  name: string;
  category: "Architectural Software" | "Rendering & Visualization" | "Design & Productivity";
  rating: number; // 1-10
  description?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface SiteConfig {
  name: string;
  fullName: string;
  title: string;
  profession: string;
  bio: string;
  birthDate: string;
  birthPlace: string;
  university: string;
  degree: string;
  yearOfStudy: string;
  highSchool: string;
  email: string;
  phone: string;
  telegram: string;
  pdfUrl: string;
  socials: SocialLink[];
}
