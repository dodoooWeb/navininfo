# Chheang Navin — Architectural Portfolio Website

A modern, minimalist, and responsive architectural portfolio website built for **Chheang Navin**, 4th-year Architecture Student at **Norton University**, Phnom Penh.

---

## 🚀 Quick Start

Run the project directly from this folder:

```bash
# 1. Start development server
npm run dev

# 2. Build for production
npm run build

# 3. Start production server
npm run start

# 4. Check code quality / linting
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Clean & Intuitive Code Structure

The project has been organized with clean separation of concerns:

```
navin info/
├── package.json                   # Root script proxy (run npm run dev from root)
└── portfolio/                     # Next.js Application
    ├── public/
    │   ├── Portfolio pdf.pdf      # Original 29-page portfolio document
    │   └── images/
    │       └── portfolio/         # High-resolution drawings, plans & 3D renders
    │           ├── navin_portrait.jpg
    │           ├── hero_studio.jpg
    │           ├── studio_concept.jpg
    │           ├── studio_plans.jpg
    │           ├── coliving_street.jpg
    │           ├── coliving_plans.jpg
    │           ├── research_wide.jpg
    │           └── ...
    └── src/
        ├── data/
        │   └── site-data.ts       # ⭐️ SINGLE SOURCE OF TRUTH (All content lives here!)
        ├── types/
        │   └── index.ts           # Complete TypeScript type definitions
        ├── app/
        │   ├── layout.tsx         # Root layout + SEO metadata + Theme Provider
        │   ├── globals.css        # Responsive tokens, fonts, & marquee animation
        │   ├── page.tsx           # Home page assembling all sections
        │   └── projects/
        │       └── [id]/          # Dedicated Project Detail Pages
        │           ├── page.tsx
        │           └── ProjectDetailClient.tsx
        ├── components/
        │   ├── layout/
        │   │   ├── Navbar.tsx     # Navigation header + Dark/Light toggle
        │   │   ├── Footer.tsx     # Studio footer + contacts
        │   │   └── Providers.tsx  # Theme provider
        │   ├── sections/
        │   │   ├── HeroSection.tsx        # Hero with background render & CTA
        │   │   ├── AboutSection.tsx       # Bio, portrait, education, and PDF button
        │   │   ├── ProjectsSection.tsx    # Works grid with category filters
        │   │   ├── SkillsSection.tsx      # Software ratings & professional attributes
        │   │   ├── ExperienceSection.tsx  # Norton University education & honors
        │   │   └── ContactSection.tsx     # Telegram, Email, and message form
        │   └── ui/
        │       ├── LogoMarquee.tsx        # Infinite horizontal tools banner
        │       ├── ProjectCard.tsx        # Card linking to /projects/[id]
        │       ├── ProjectModal.tsx       # Fast sheet inspection drawer
        │       ├── SectionHeading.tsx     # Reusable section header
        │       ├── AnimatedSection.tsx    # Viewport reveal wrapper
        │       └── Button.tsx             # Standardized buttons
        └── lib/
            └── utils.ts           # Tailwind merge helper
```

---

## 🛠️ How to Manage and Edit Content

Everything is centralized inside [`portfolio/src/data/site-data.ts`](file:///Users/user/Desktop/bo/navin%20info/portfolio/src/data/site-data.ts) so you don't have to touch component code to make updates:

### 1. Update Profile & Contacts
Open `src/data/site-data.ts` and edit the `siteConfig` object:
- Change phone / Telegram: `siteConfig.phone`
- Change email: `siteConfig.email`
- Change bio statement: `siteConfig.bio`

### 2. Add or Edit Projects
Add an entry to `projects` array in `site-data.ts`:
```ts
{
  id: "your-project-id",
  number: "04",
  title: "Project Name",
  subtitle: "Subtitle / Typology",
  category: "Residential & Workspace",
  semester: "Year 4 / Semester 1",
  location: "Phnom Penh, Cambodia",
  description: "...",
  concept: "...",
  image: "/images/portfolio/your-hero-image.jpg",
  tags: ["AutoCAD 2D", "SketchUp", "D5 Render"],
  gallery: [
    {
      title: "Main Facade",
      image: "/images/portfolio/...",
      type: "render",
      caption: "..."
    }
  ],
  highlights: ["Feature 1", "Feature 2"]
}
```
*Next.js will automatically generate a dedicated `/projects/your-project-id` page for it!*

### 3. Update Skills & Ratings
In `site-data.ts`, adjust `softwareSkills`:
```ts
{
  name: "AutoCAD 2D",
  category: "Architectural Software",
  rating: 9, // rating out of 10
  description: "2D drafting, floor plans, sections, elevations & dimensioning"
}
```

---

## 🎨 Technology Stack
- **Framework**: Next.js 16 (App Router + Turbopack)
- **Styling**: Tailwind CSS + Custom CSS Design System
- **Icons**: Tabler Icons (`@tabler/icons-react`)
- **Motion**: Framer Motion
- **Theme**: Dark & Light mode via `next-themes`
- **Validation**: Strict TypeScript + ESLint (0 errors, 0 warnings)
