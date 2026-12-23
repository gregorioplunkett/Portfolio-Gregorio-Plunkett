import type { PortfolioContent } from "./types";

/**
 * English portfolio content.
 * Edit this file (and `es.ts`) to update your personal info,
 * experience, tech stack, and projects without touching components.
 */
export const en: PortfolioContent = {
  meta: {
    title: "Gregorio Plunkett — Full Stack Developer",
    description:
      "Personal software developer portfolio of Gregorio Plunkett. Projects, tech stack, and contact.",
  },
  profile: {
    name: "I'm Gregorio Plunkett",
    role: "Advanced Software Engineer Student (UNS) - Full Stack Developer",
    headline:
      "I build fast, accessible, and scalable web applications with a strong focus on user experience and maintainable code.",
    availability: "Available for new opportunities",
    available: false,
    location: "Bahía Blanca, Argentina",
    timezone: "America/Argentina/Buenos_Aires",
    avatar: "/images/grego-cutout.webp",
    cvUrl: "/cv/cv-en.pdf",
    cvFileName: "CV-Gregorio-Plunkett-EN.pdf",
    socials: {
      github: "https://github.com/gregorioplunkett",
      linkedin: "https://www.linkedin.com/in/gregorio-plunkett/",
      email: "gregorioplunketta@gmail.com",
    },
  },
  nav: {
    about: "About",
    experience: "Experience",
    stack: "Tech Stack",
    projects: "Projects",
    contact: "Contact",
    commandHint: "Commands",
  },
  hero: {
    downloadCv: "Download Resume",
    viewProjects: "View projects",
    copyEmail: "Copy email",
    emailCopied: "Email copied to clipboard!",
    localTime: "Local time",
  },
  about: {
    eyebrow: "About me",
    title: "Thoughtful engineering for real-world products",
    paragraphs: [
      "I am an advanced **Information Systems Engineering** student at **Universidad Nacional del Sur (UNS)**, focused on **Full-Stack** software development and designing maintainable systems.",
      "Throughout my degree and personal projects, I have worked across the entire software development lifecycle: from requirements elicitation and **architecture design** to implementation, deployment, and performance testing. I have also worked in **agile teams** with incremental deliveries and built experimental **local AI** solutions, such as agents powered by **Python and Ollama**. In addition, I designed technology innovation proposals for a university challenge, integrating **Real-World Asset (RWA) tokenization**, regulatory analysis, and financial modeling.",
      "**Core stack:**",
      "· **Frontend & Backend:** TypeScript, React, Next.js, Node.js, NestJS, Java, Python",
      "· **Data & Tools:** PostgreSQL, Prisma, Git/GitHub, Postman, k6, Vercel",
      "· **Engineering:** Agile Methodologies (**Scrum**), **Software Architecture**, Requirements Engineering, **QA**.",
      "I am looking to keep growing within development teams where I can bring technical judgment, **best practices**, and enthusiasm for solving real-world problems.",
    ],
    downloadCv: "Download Resume (PDF)",
    highlights: [
      { label: "Focus", value: "Full-Stack & Architecture" },
      { label: "Languages", value: "Spanish (Native) · English (Cambridge B2)" },
      { label: "Work style", value: "Remote / Hybrid / In-Person" },
    ],
  },
  experience: {
    eyebrow: "Career",
    title: "Work experience",
    items: [],
  },
  stack: {
    eyebrow: "Tech stack",
    title: "Technologies I work with",
    subtitle:
      "The tools I rely on daily to take ideas from early prototype to production.",
    categories: [
      {
        id: "frontend",
        title: "Frontend",
        items: [
          { name: "TypeScript" },
          { name: "JavaScript" },
          { name: "React.js" },
          { name: "Next.js" },
          { name: "Tailwind CSS" },
        ],
      },
      {
        id: "backend",
        title: "Backend & Languages",
        items: [
          { name: "Node.js" },
          { name: "Python" },
          { name: "Java" },
          { name: "REST API Development" },
          { name: "Prisma ORM" },
          { name: "Prolog" },
          { name: "Local LLMs" },
          { name: "C++" },
        ],
      },
      {
        id: "data",
        title: "Data & Tools",
        items: [
          { name: "PostgreSQL" },
          { name: "Vercel" },
          { name: "Git" },
          { name: "GitHub" },
        ],
      },
      {
        id: "tools",
        title: "Software Engineering",
        items: [
          { name: "Software Architecture" },
          { name: "Requirements Engineering" },
          { name: "Object-Oriented Programming (OOP)" },
          { name: "Software Testing" },
          { name: "Agile Methodologies" },
        ],
      },
    ],
  },
  projects: {
    eyebrow: "Selected work",
    title: "Featured projects",
    subtitle:
      "A curated mix of personal products and collaborative projects I contributed to.",
    filters: {
      all: "All",
      personal: "Personal",
      collaboration: "Collaborations",
    },
    categoryLabels: {
      personal: "Personal project",
      collaboration: "Collaboration",
    },
    viewDetails: "View details",
    liveDemo: "Live demo",
    sourceCode: "Source code",
    downloadReport: "Summary PDF",
    roleLabel: "My role",
    highlightsLabel: "Key highlights",
    closeModal: "Close",
    items: [
      
      {
        id: "undead-flags",
        title: "Undead Flags",
        category: "personal",
        role: "Full Stack Developer",
        year: "2026",
        shortDescription:
          "2D pixel-art browser defense game where you hold off waves of zombies by typing the English names of world flags as fast as possible.",
        fullDescription:
          "Browser-based 2D pixel-art defense game rendered pixel-perfectly on HTML5 Canvas. Displays one world flag at a time with a typing prompt: exact matches deal full damage to the nearest zombie with speed and streak bonuses, minor spelling typos deal reduced damage, and misses automatically cycle the flag. Features progressive zombie waves, combat VFX, score/stats tracking, and 8-bit retro sound effects.",
        highlights: [
          "Pixel-perfect HTML5 Canvas 2D game loop featuring animated soldier and zombie sprites plus combat VFX.",
          "Full world countries & flags database (flag-icons) with spelling tolerance evaluation, speed bonuses, and streak multipliers.",
          "Horizontal lane combat with progressively challenging zombie waves.",
          "Start, Pause, and Game Over screens, score & accuracy stats, and retro 8-bit audio feedback.",
        ],
        stack: [
          "TypeScript",
          "Vite",
          "HTML5 Canvas",
          "CSS",
          "flag-icons",
          "Vercel",
        ],
        repoUrl: "https://github.com/gregorioplunkett/Undead-Flags",
        demoUrl: "https://undead-flags.vercel.app/",
        image: "/images/undead.png",
        accent:
          "from-[#A9DBB8]/60 via-[#7CA5B8]/25 to-transparent dark:from-[#38369A]/45 dark:via-[#A9DBB8]/20",
      },
      {
        id: "nba-courtlens",
        title: "NBA CourtLens",
        category: "collaboration",
        role: "Full Stack Developer",
        year: "2026",
        shortDescription:
          "Interactive Python analytics dashboard for the NBA featuring vector shot charts, Play-by-Play tracking, expected shot quality ML models (xFG%), local SQLite caching, and PDF/CSV scouting report exports.",
        fullDescription:
          "Interactive data analytics and Machine Learning web platform built for NBA basketball. Explore vector Shot Charts with situational filters (Clutch Time, court zone, distance, and play type), break down games minute-by-minute (Play-by-Play, Lead Tracker, and automatic Scoring Runs detection), compare players head-to-head, and export scouting reports in PDF and CSV. Powered by a cache-first SQLite ETL pipeline connected to the official NBA Stats API and an xFG% Machine Learning module comparing Logistic Regression and Random Forest with cross-validation to estimate expected shot quality and measure Shot Making Over Expected. In the deployed version, the system only works with data stored on the local cache because of restricted access to the NBA Stats API, but the codebase is fully functional and can be run locally with an internet connection to fetch data from the API.",
        highlights: [
          "Cache-First ETL with NBA Stats: automated ingestion via nba_api backed by a relational SQLite cache for instant queries.",
          "Vector Shot Charts in Plotly: scatter maps, KDE heatmaps, and zone efficiency with situational and Clutch Time filters.",
          "Detailed Play-by-Play: minute-by-minute Lead Tracker, quarter splits, and automatic Scoring Runs detection.",
          "Machine Learning (xFG%): Logistic Regression & Random Forest with 5-Fold CV, calibration, and Shot Making Over Expected rankings.",
          "PDF/CSV Scouting Reports: automated exports featuring KPIs, Matplotlib half-court diagrams, zone breakdowns, and shot logs (fpdf2).",
        ],
        stack: [
          "Python",
          "Plotly",
          "Streamlit",
          "Machine Learning",
          "NBA Stats API",
          "SQLite",
          "Pandas",
          "NumPy",
          "Matplotlib",
        ],
        repoUrl: "https://github.com/gregorioplunkett/NBA-CourtLens",
        demoUrl: "https://nbacourtlens.streamlit.app/",
        image: "/images/nbacourtlens.png",
        accent:
          "from-[#C6EBBE]/65 via-[#A9DBB8]/30 to-transparent dark:from-[#38369A]/45 dark:via-[#7CA5B8]/20",
      },
      {
        id: "agente-fisica",
        title: "Physics I Agent",
        category: "collaboration",
        role: "Full Stack Developer",
        year: "2026",
        shortDescription:
          "Conversational agent powered by a local Ollama model that answers university physics questions and generates vector diagrams from circular motion tracking.",
        fullDescription:
          "Automated measurement of physical trajectories using Computer Vision (HSV), Savitzky-Golay filtering, vector kinematics with uncertainty analysis, and automated validation against manual Tracker measurements.",
        highlights: [
          "Color-based object tracking using an HSV filter.",
          "Vector kinematics and dynamics, generating multiple plots and results reports.",
          "Savitzky-Golay filtering for data smoothing.",
          "Conversational agent powered by a local Ollama model to answer physics questions based on computed data and course lecture notes.",
        ],
        stack: ["Python", "Ollama", "Streamlit", "SciPy / NumPy", "Matplotlib"],
        repoUrl: "https://github.com/mdiomedi/Agente-Fisica",
        image: "/images/agente-fisica-img.png",
        accent: "from-[#C6EBBE]/65 via-[#A9DBB8]/30 to-transparent dark:from-[#38369A]/45 dark:via-[#7CA5B8]/20",
      },
      {
        id: "token-challenge",
        title: "VRD-ZF Token (RWA)",
        category: "collaboration",
        role: "Frontend Lead",
        year: "2026",
        shortDescription:
          "Interactive web portal and end-to-end Real-World Asset (RWA) tokenization proposal to finance a logistics warehouse at Puerto Galván (ZONASUR).",
        fullDescription:
          "Led frontend development for an interactive investor portal and end-to-end tokenized Debt Security (VRD) proposal built for SmartPort Lab's 2026 University Challenge. The platform showcases a financial trust financing a 5,000 m² logistics warehouse at Puerto Galván backed by ZONASUR (USD 1,750,000 across 35,000 tokens at USD 50 each), integrating Argentina's CNV sandbox framework, regulated Polygon (ERC-3643) blockchain architecture, and two-stage financial modeling.",
        highlights: [
          "Responsive investor-facing web portal with optimized UX presenting the trust structure and tokenized issuance.",
          "RWA design aligned with Argentina's CNV regulatory sandbox (Law 26,831 & RG 1069/1081/1087/1146/1150) and 1:1 book-entry custody at Caja de Valores.",
          "Technical architecture on Polygon (ERC-3643 / T-REX standard), on-chain identity (OnchainID + KYC), and Chainlink Functions oracle with milestone-based escrow.",
          "Two-stage financial structure: fixed-income debt (VRD with quarterly USD-equivalent coupons) followed by a Participation Certificate (CP) sharing net rental income.",
        ],
        stack: [
          "React",
          "TypeScript",
          "CSS",
          "JavaScript",
          "Polygon",
          "ERC-3643",
          "Vercel",
        ],
        repoUrl: "https://github.com/gregorioplunkett/Token-VRD-ZF",
        demoUrl: "https://token-vrd-zf.vercel.app/",
        documentUrl: "/docs/resumen-ejecutivo-vrd-zf.pdf",
        documentFileName: "Executive-Summary-White-Paper-VRD-ZF.pdf",
        documentLabel: "Summary PDF",
        image: "/images/token-vrdzf-img.png",
        accent:
          "from-[#7CA5B8]/45 via-[#38369A]/20 to-transparent dark:from-[#7CA5B8]/30 dark:via-[#020887]/35",
      },
      {
        id: "sistema-sala-medica",
        title: "Medical Clinic Management System",
        category: "personal",
        role: "Full Stack Developer",
        year: "2026",
        shortDescription:
          "Web application to manage appointments, physician schedules, patients, vaccinations, billing, health insurance providers, and auditing for a medical clinic.",
        fullDescription:
          "Contributed to a university project building an end-to-end management system for a medical clinic, covering scheduling, patient records, vaccinations, billing, and health insurance workflows.",
        highlights: [
          "Medical schedule management",
          "Appointment booking",
          "Vaccination management",
          "Payments and health insurance coverage management",
          "Electronic medical records",
        ],
        stack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
        repoUrl: "https://github.com/pss2026-comision3/sistema-sala-medica",
        image: "/images/salamedicaimg.png",
        accent:
          "from-[#A9DBB8]/60 via-[#7CA5B8]/25 to-transparent dark:from-[#A9DBB8]/25 dark:via-[#38369A]/35",
      },
      {
        id: "agua-ya",
        title: "Agua Ya! - Feedback",
        category: "personal",
        role: "Full Stack Developer",
        year: "2026",
        shortDescription:
          "Feedback platform for a drinking water delivery ecosystem, part of a network of 5 interconnected REST API applications.",
        fullDescription:
          "AguaYa Feedback is a platform dedicated to managing ratings and customer feedback for the AguaYa water delivery service. It acts as a bridge between end customers (Buyer App), sellers (Seller App), logistics (Delivery/Control Plane), and administration (Analytics Dashboard), enabling transparent quality control across the delivery workflow. Users can rate orders with stars, comments, and photo evidence uploaded via Cloudinary, while sellers monitor their satisfaction metrics on a dedicated dashboard and administrators have moderation tools to preserve platform integrity.",
        highlights: [
          "Star ratings and reviews with Cloudinary photo uploads to document delivery condition.",
          "REST API integration across a network of 5 interconnected apps (Buyer, Seller, Delivery, Analytics, and Feedback).",
          "Seller metrics dashboard to track average customer satisfaction scores.",
          "Role-based authentication with Clerk and moderation tools for platform administrators.",
        ],
        stack: [
          "Next.js",
          "Prisma",
          "PostgreSQL",
          "Tailwind CSS",
          "Clerk",
          "Cloudinary",
          "REST API",
          "Vercel",
        ],
        repoUrl: "https://github.com/IAW-2026/proyecto-b-feedback-aquadrom",
        demoUrl: "https://proyecto-b-feedback-aquadrom.vercel.app",
        image: "/images/aguayafeedbackimg.png",
        accent:
          "from-[#A9DBB8]/60 via-[#7CA5B8]/25 to-transparent dark:from-[#A9DBB8]/25 dark:via-[#38369A]/35",
      },
      {
        id: "2048-game",
        title: "2048 Game",
        category: "personal",
        role: "Full Stack Developer",
        year: "2025",
        shortDescription:
          "2048-style puzzle game built with a Prolog logic engine and a React frontend.",
        fullDescription:
          "2048 Game is a classic sliding-tile puzzle implemented with Prolog and React. Players slide numbered tiles across the board to merge matching values while all core game rules and board transitions are evaluated declaratively in Prolog.",
        highlights: [
          "Declarative board logic, tile sliding, merging rules, and score calculation implemented entirely in Prolog.",
          "Seamless bridge between the Prolog logic engine and the React frontend powered by Pengines.",
          "Real-time move validation, new tile spawning, and win/game-over state detection.",
          "Interactive, responsive user interface built with React and JavaScript.",
        ],
        stack: ["JavaScript", "Prolog", "React", "Pengines"],
        repoUrl: "https://github.com/gregorioplunkett/Proyecto-de-Logica---2048",
        image: "/images/2048img.png",
        accent:
          "from-[#A9DBB8]/60 via-[#7CA5B8]/25 to-transparent dark:from-[#A9DBB8]/25 dark:via-[#38369A]/35",
      },
      {
        id: "mario-java",
        title: "Mario Game in Java",
        category: "personal",
        role: "Full Stack Developer",
        year: "2024",
        shortDescription:
          "Mario Bros-style platformer game implemented in Java.",
        fullDescription:
          "A custom Mario Bros-inspired platformer built in Java. Players control Mario across multiple levels and two distinct game modes, dodging and defeating enemies while collecting power-ups to increase their score.",
        highlights: [
          "Applied software design patterns to improve code structure and modularity.",
          "Two distinct game modes, each with its own visual aesthetic.",
          "Multi-level progression and scoring system.",
          "Enemies and power-ups implemented to increase gameplay challenge and variety.",
        ],
        stack: ["Java", "Game Development"],
        repoUrl: "https://github.com/gregorioplunkett/Mario-game-in-Java",
        image: "/images/marioimg.png",
        accent:
          "from-[#A9DBB8]/60 via-[#7CA5B8]/25 to-transparent dark:from-[#A9DBB8]/25 dark:via-[#38369A]/35",
      },
      {
        id: "agua-ya-analytics",
        title: "Agua Ya! - Analytics",
        category: "personal",
        role: "Full Stack Developer",
        year: "2025",
        shortDescription:
          "Consolidated analytics dashboard for the AguaYa drinking water delivery university project.",
        fullDescription:
          "Collaboratively built a metrics dashboard for the AguaYa university project, enabling administrators and sellers to monitor service performance across the drinking water delivery ecosystem. It consolidates data from the Buyer, Seller, and Delivery apps to surface key insights on customer satisfaction, delivery times, and operational efficiency.",
        highlights: [
          "Interactive charts and data visualizations powered by Recharts to surface key delivery service metrics.",
          "REST API integration within a network of 5 interconnected apps (Buyer, Seller, Delivery, Analytics, and Feedback).",
          "Custom filters and configurable views so administrators can explore data according to their needs.",
        ],
        stack: [
          "Next.js",
          "Prisma",
          "PostgreSQL",
          "Tailwind CSS",
          "Clerk",
          "Cloudinary",
          "REST API",
          "Recharts",
          "Vercel",
        ],
        repoUrl: "https://github.com/IAW-2026/etapa-3-analytics-dashboard-aguaYa",
        demoUrl: "https://etapa-3-analytics-dashboard-agua-ya.vercel.app/dashboard",
        image: "/images/dashboardimg.png",
        accent:
          "from-[#A9DBB8]/60 via-[#7CA5B8]/25 to-transparent dark:from-[#A9DBB8]/25 dark:via-[#38369A]/35",
      },
    ],
  },
  footer: {
    eyebrow: "Contact",
    title: "Let's build something together",
    subtitle:
      "I'm open to full-time roles, freelance projects, or simply chatting about technology and product.",
    copyEmail: "Copy email",
    sendEmail: "Send email",
    rights: "All rights reserved.",
    builtWith: "Built with Next.js, Tailwind CSS, and deployed on Vercel.",
  },
  commandPalette: {
    placeholder: "Type a command or jump to a section...",
    noResults: "No matching commands found.",
    groups: {
      navigation: "Navigation",
      actions: "Quick actions",
    },
    actions: {
      toggleTheme: "Toggle theme (Light / Dark)",
      toggleLanguage: "Switch language to Español",
      copyEmail: "Copy email address",
      downloadCv: "Download Resume (EN)",
    },
  },
};
