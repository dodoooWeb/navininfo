/* ──────────────────────────────────────────────
 * Site Data & Constants
 * Real Architectural Portfolio Data for Chheang Navin
 * ────────────────────────────────────────────── */

import type {
  SiteConfig,
  NavLink,
  Project,
  EducationItem,
  Achievement,
  SoftwareSkill,
} from "@/types";

/* ── Site Configuration ────────────────────── */
export const siteConfig: SiteConfig = {
  name: "Chheang Navin",
  fullName: "Chheang Navin",
  title: "Chheang Navin — Architectural Portfolio",
  profession: "Architecture Student & Designer",
  bio: "Hello, my name is Chheang Navin. I am a fourth-year architecture student at Norton University. As an architecture student, I learned theory, do extensive research, and study building systems. I am particularly interested in the advancement of sustainable development and aspire to contribute to innovative, environmentally responsible design solutions. My ultimate goal is to continue to gain more knowledge, experience, and learn from those around me, enabling me to express myself clearly through architecture.",
  birthDate: "20 December 2004",
  birthPlace: "Phnom Penh, Cambodia",
  university: "Norton University",
  degree: "Bachelor of Architecture and Urbanism",
  yearOfStudy: "4th Year (2023 – Present)",
  highSchool: "Tounfa High School (2016 – 2022)",
  email: "navinnchheang2012@gmail.com",
  phone: "+855 89 214 251",
  telegram: "+855 89 214 251",
  pdfUrl: "/Portfolio%20pdf.pdf",
  socials: [
    { platform: "Telegram", url: "https://t.me/+85589214251" },
    { platform: "Email", url: "mailto:navinnchheang2012@gmail.com" },
    { platform: "Portfolio PDF", url: "/Portfolio%20pdf.pdf" },
  ],
};

/* ── Navigation Links ──────────────────────── */
export const navLinks: NavLink[] = [
  { label: "Overview", href: "#hero" },
  { label: "Profile", href: "#about" },
  { label: "Works", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Academic", href: "#academic" },
  { label: "Contact", href: "#contact" },
];

/* ── Hero Stats ────────────────────────────── */
export const heroStats = [
  { label: "Academic Level", value: "Year 4" },
  { label: "Studio Works", value: "3 Major" },
  { label: "Certificates", value: "3 Honors" },
  { label: "Institution", value: "Norton Univ." },
];

/* ── Architectural Projects ────────────────── */
export const projects: Project[] = [
  {
    id: "studio-house",
    number: "01",
    title: "Studio House",
    subtitle: "Archi-Studio (Live-Work Dwelling)",
    category: "Residential & Workspace",
    semester: "Year 3 / Semester 1",
    location: "Phnom Penh, Cambodia",
    description:
      "A live-work dwelling designed not only as a dedicated space for architectural practice, but as a place of retreat and restoration. The project balances productivity with relaxation, allowing the occupant to transition naturally between work, rest, and everyday living.",
    concept:
      "The concept emphasizes equilibrium—between work and rest, openness and privacy, inside and outside. Spaces are arranged to create deliberate moments of pause, encouraging a slower, more mindful daily routine while maximizing natural daylight and cross-ventilation.",
    image: "/images/portfolio/hero_studio.jpg",
    tags: [
      "AutoCAD 2D",
      "SketchUp",
      "D5 Render",
      "V-Ray",
      "Passive Cooling",
      "Rooftop Garden",
      "Wood & Brick Screen",
    ],
    featured: true,
    gallery: [
      {
        title: "Main Facade & Sun Screen",
        image: "/images/portfolio/hero_studio.jpg",
        type: "render",
        caption:
          "Front elevation featuring perforated brick lattice, warm timber louvers, and tiered garden balconies.",
      },
      {
        title: "Concept Design & Massing Form",
        image: "/images/portfolio/studio_concept.jpg",
        type: "concept",
        caption:
          "Step-by-step volumetric evolution: Solid form -> Divide form -> Subtract for entry courtyard -> Add rooftop garden -> Final form.",
      },
      {
        title: "Exterior Perspectives & Daylight Atmosphere",
        image: "/images/portfolio/studio_views.jpg",
        type: "render",
        caption:
          "Multiple perspective viewpoints demonstrating garden courtyard integration and boundary wall design.",
      },
      {
        title: "Architectural Floor Plans (1:100)",
        image: "/images/portfolio/studio_plans.jpg",
        type: "drawing",
        caption:
          "Detailed plans: Ground Floor (Art Gallery, Library, Courtyard, Living), First Floor (Studio, Master Bed), Second Floor, and Roof Plan.",
      },
      {
        title: "Elevations & Technical Construction Details",
        image: "/images/portfolio/studio_elevations.jpg",
        type: "drawing",
        caption:
          "Orthographic elevations and construction sections detailing thermal insulation, waterproof membrane, and drainage gravel layers.",
      },
    ],
    highlights: [
      "Integrated architectural studio on upper level with ground-floor gallery",
      "Passive climate control with timber louvers and perforated brick lattice",
      "Full construction drawings at 1:100 scale with technical insulation details",
      "Private rooftop garden creating an ecological sanctuary",
    ],
  },
  {
    id: "co-living",
    number: "02",
    title: "Co-Living",
    subtitle: "Shared Urban Housing & Community Hub",
    category: "Housing & Community",
    semester: "Year 3 / Semester 2",
    location: "Khan Daun Penh, Sangkat Srah Chak, Phnom Penh",
    description:
      "An innovative co-living community offering flexible, affordable shared housing in Phnom Penh's historic core. Encompassing single and double shared suites, shared lounges, co-working facilities, and ground-floor neighborhood amenities.",
    concept:
      "Drawing from Khan Daun Penh's historic heritage and dense urban fabric, the building re-interprets traditional shophouse typologies into a vertical community. Carved lightwells and communal pocket terraces facilitate social interaction and natural airflow.",
    image: "/images/portfolio/coliving_street.jpg",
    tags: [
      "AutoCAD 2D",
      "SketchUp",
      "D5 Render",
      "Photoshop",
      "Urban Regeneration",
      "Co-Living",
      "Daun Penh",
    ],
    featured: true,
    gallery: [
      {
        title: "Contextual Street Perspective",
        image: "/images/portfolio/coliving_street.jpg",
        type: "render",
        caption:
          "Pedestrian perspective illustrating street-level activation, canopy integration, and pedestrian crosswalk connection.",
      },
      {
        title: "Main Brick & Timber Facade",
        image: "/images/portfolio/coliving_facade.jpg",
        type: "render",
        caption:
          "Terracotta masonry wall texture, operable shading fins, and recessed garden balconies.",
      },
      {
        title: "Urban Location & Street Network Map",
        image: "/images/portfolio/coliving_map.jpg",
        type: "site",
        caption:
          "Contextual mapping in Sangkat Srah Chak near Wat Phnom, Central Market, and Phnom Penh railway station.",
      },
      {
        title: "Site Transformation History (1950 — 2025)",
        image: "/images/portfolio/coliving_history.jpg",
        type: "history",
        caption:
          "Historical morphology trace: 1950s colonial fabric, 2003 residential era, 2012 commercial shift, and 2025 modern redevelopment.",
      },
      {
        title: "Form Development & Massing Subtraction",
        image: "/images/portfolio/coliving_concept.jpg",
        type: "concept",
        caption:
          "Transformation from solid volume to dual-courtyard massing with stepped green rooftop terrace.",
      },
      {
        title: "Comprehensive Floor Plans (1:200)",
        image: "/images/portfolio/coliving_plans.jpg",
        type: "drawing",
        caption:
          "Ground Floor (Gym, Cafe, Mini Mart, Bike Shed, Canteen) through Fourth Floor (Shared Kitchens, Dining, Working spaces).",
      },
    ],
    highlights: [
      "Comprehensive 75-year urban history and spatial context analysis",
      "Active mixed-use ground plane with cafe, mini mart, laundry, and bike hub",
      "Socially cohesive interior layouts with shared kitchens and quiet study pods",
      "Rhythmic brick facade respecting Phnom Penh's historic architectural language",
    ],
  },
  {
    id: "research-center",
    number: "03",
    title: "Architecture Research Center",
    subtitle: "Interdisciplinary Design & Innovation Hub",
    category: "Educational & Cultural",
    semester: "Year 3 / Semester 2",
    location: "Sangkat Prek Leap, Khan Chroy Changva, Phnom Penh",
    description:
      "A dynamic and interdisciplinary campus designed for architectural innovation, experimentation, and research. The facility serves as a catalyst for collaboration between students, faculty members, and practicing professionals.",
    concept:
      "Organized around four core principles: Flexibility, Functionality, Knowledge Resource, and Sustainability. The massing derives from an organic tree-branch subtraction, topped with rhythmic sawtooth roofs that harvest consistent, glare-free northern daylight into fabrication and design studios.",
    image: "/images/portfolio/research_wide.jpg",
    tags: [
      "AutoCAD 2D",
      "SketchUp",
      "D5 Render",
      "Photoshop",
      "Sawtooth Roof",
      "Sustainable Design",
      "Chroy Changva",
    ],
    featured: true,
    gallery: [
      {
        title: "Civic Plaza & Master Overview",
        image: "/images/portfolio/research_wide.jpg",
        type: "render",
        caption:
          "Expansive plaza perspective showing sawtooth roof origami, brick screening, and generous public realm landscaping.",
      },
      {
        title: "Monumental Entrance Portico",
        image: "/images/portfolio/research_entrance.jpg",
        type: "render",
        caption:
          "Detailed view of brick brise-soleil lattice, double-height covered walkway, and vertical louvers.",
      },
      {
        title: "Riverfront Regional Context Map",
        image: "/images/portfolio/research_map.jpg",
        type: "site",
        caption:
          "Prek Leap peninsula location in rapidly modernizing Chroy Changva along the Mekong & Tonle Sap riverbanks.",
      },
      {
        title: "Satellite Site History (2010 — 2025)",
        image: "/images/portfolio/research_history.jpg",
        type: "history",
        caption:
          "Satellite imagery showing 15-year transformation from open agricultural land into a bustling urban node.",
      },
      {
        title: "Tree-Branch Concept & Form Evolution",
        image: "/images/portfolio/research_concept.jpg",
        type: "concept",
        caption:
          "Volumetric breakdown based on core values: Flexibility, Functionality, Knowledge Resource, and Sustainability.",
      },
      {
        title: "Architectural Elevations (Front, Back, Left, Right)",
        image: "/images/portfolio/research_elevations.jpg",
        type: "drawing",
        caption:
          "Complete orthographic elevations with facade fenestration, daylight clerestories, and landscape integration.",
      },
      {
        title: "Streetscape Perspectives & Light Monitors",
        image: "/images/portfolio/research_details.jpg",
        type: "render",
        caption:
          "Angular perspectives highlighting sawtooth clerestory roof geometry and street-facing promenade.",
      },
    ],
    highlights: [
      "Saw-tooth roof engineering providing passive indirect natural illumination",
      "Organic tree-branch spatial morphology encouraging interdisciplinary encounters",
      "Flexible research laboratories, digital fabrication workshops, and critique arenas",
      "Responsive building envelope tuned to tropical climatic conditions",
    ],
  },
];

/* ── Education Timeline ────────────────────── */
export const education: EducationItem[] = [
  {
    id: "edu-01",
    institution: "Norton University",
    degree: "Bachelor of Architecture and Urbanism",
    period: "2023 — Present (4th Year)",
    location: "Phnom Penh, Cambodia",
    status: "In Progress",
    description:
      "Rigorous coursework in architectural theory, structural systems, sustainable design methods, urban planning, construction documentation, and building codes.",
  },
  {
    id: "edu-02",
    institution: "Tounfa High School",
    degree: "High School Diploma",
    period: "2016 — 2022",
    location: "Phnom Penh, Cambodia",
    status: "Graduated",
    description:
      "Graduated with foundational excellence in mathematics, physics, fine arts, and technical drawing.",
  },
];

/* ── Honors & Achievements ─────────────────── */
export const achievements: Achievement[] = [
  {
    id: "ach-01",
    title: "Certificate of Khmer Architecture (Design and Sculpture)",
    year: "Year 2",
    description:
      "Awarded for deep study, documentation, and sculptural appreciation of classical Khmer architectural traditions and proportions.",
  },
  {
    id: "ach-02",
    title: "Certificate of Conservation and Development Pagoda",
    year: "Year 2",
    description:
      "Recognized for contributing research and architectural documentation toward heritage pagoda conservation and sustainable community renewal.",
  },
  {
    id: "ach-03",
    title: "Certificate of Appreciation — Scrap and Share Competition",
    year: "2025",
    description:
      "Honored for innovative material reuse, environmental consciousness, and sustainable design prototyping.",
  },
];

/* ── Software & Technical Skills ───────────── */
export const softwareSkills: SoftwareSkill[] = [
  {
    name: "AutoCAD 2D",
    category: "Architectural Software",
    rating: 9,
    description: "2D drafting, floor plans, sections, elevations & dimensioning",
  },
  {
    name: "SketchUp",
    category: "Architectural Software",
    rating: 9,
    description: "3D architectural modeling, massing studies & detail modeling",
  },
  {
    name: "D5 Render",
    category: "Rendering & Visualization",
    rating: 9,
    description: "Real-time ray-tracing, photorealistic renders & video walkthroughs",
  },
  {
    name: "V-Ray Render",
    category: "Rendering & Visualization",
    rating: 8,
    description: "Physically based lighting, materials & interior/exterior rendering",
  },
  {
    name: "Adobe Photoshop",
    category: "Design & Productivity",
    rating: 9,
    description: "Post-production rendering, conceptual collages & presentation sheets",
  },
  {
    name: "MS PowerPoint",
    category: "Design & Productivity",
    rating: 8,
    description: "Architectural presentation decks & client pitch portfolios",
  },
  {
    name: "MS Word",
    category: "Design & Productivity",
    rating: 8,
    description: "Design reports, project specifications & research documentation",
  },
];

/* ── Professional & Soft Skills ────────────── */
export const professionalSkills: string[] = [
  "Architectural Communication",
  "Design Teamwork & Collaboration",
  "Creative Flexibility",
  "Open-Minded Problem Solving",
  "Critical Design Thinking",
  "Continuous Learning & Adaptability",
  "Contextual Urban Research",
  "Sustainable Passive Strategies",
];

/* ── Languages ─────────────────────────────── */
export const languages = [
  { name: "Khmer", level: "Native", rating: 10 },
  { name: "English", level: "Proficient", rating: 8 },
];
