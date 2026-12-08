# Chheang Navin — Architectural Portfolio Website

A modern, minimalist, and responsive architectural portfolio website built for **Chheang Navin**, 4th-year Architecture Student at **Norton University**, Phnom Penh.

---

## 🚀 Quick Start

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

## 📁 Code Structure

```
portfolio/
├── public/
│   ├── Portfolio pdf.pdf      # Original 29-page portfolio document
│   └── images/
│       └── portfolio/         # High-resolution drawings, plans & 3D renders
├── src/
│   ├── data/
│   │   └── site-data.ts       # ⭐️ SINGLE SOURCE OF TRUTH (All content lives here!)
│   ├── types/
│   │   └── index.ts           # Complete TypeScript type definitions
│   ├── app/
│   │   ├── layout.tsx         # Root layout + SEO metadata + Theme Provider
│   │   ├── globals.css        # Responsive tokens, fonts, & marquee animation
│   │   ├── page.tsx           # Home page assembling all sections
│   │   └── projects/
│   │       └── [id]/          # Dedicated Project Detail Pages
│   │           ├── page.tsx
│   │           └── ProjectDetailClient.tsx
│   ├── components/
│   │   ├── layout/            # Navbar, Footer, Providers
│   │   ├── sections/          # Hero, About, Projects, Skills, Experience, Contact
│   │   └── ui/                # LogoMarquee, ProjectCard, ProjectModal, SectionHeading
│   └── lib/
│       └── utils.ts           # Tailwind merge helper
```

---

## 🛠️ Content Management (Single Source of Truth)

All data is managed in [`src/data/site-data.ts`](file:///Users/user/Desktop/bo/navin%20info/portfolio/src/data/site-data.ts):
- **Personal Profile**: Edit `siteConfig`
- **Architectural Projects**: Add or modify entries in `projects` (Dedicated `/projects/[id]` pages are auto-generated!)
- **Software Skills**: Edit `softwareSkills` ratings and descriptions
- **Honors & Education**: Edit `education` and `achievements` arrays
