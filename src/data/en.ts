import type { PortfolioContent } from "./types";

/**
 * English portfolio content.
 * Edit this file (and `es.ts`) to update your personal info,
 * experience, tech stack, and projects without touching components.
 */
export const en: PortfolioContent = {
  meta: {
    title: "Your Name — Full Stack Developer",
    description:
      "Personal software developer portfolio. Projects, tech stack, experience, and contact.",
  },
  profile: {
    name: "Your Full Name",
    role: "Full Stack Developer",
    headline:
      "I build fast, accessible, and scalable web applications with a strong focus on user experience and maintainable code.",
    availability: "Available for new opportunities",
    available: true,
    location: "Buenos Aires, Argentina",
    timezone: "America/Argentina/Buenos_Aires",
    avatar: "/images/avatar.svg",
    cvUrl: "/cv/cv-en.pdf",
    cvFileName: "CV-Your-Name-EN.pdf",
    socials: {
      github: "https://github.com/tu-usuario",
      linkedin: "https://linkedin.com/in/tu-usuario",
      email: "hola@tudominio.dev",
      twitter: "https://x.com/tu-usuario",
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
      "I am a software developer passionate about crafting clean interfaces and reliable backend architectures. I enjoy turning complex problems into simple, fast, and delightful user experiences.",
      "I primarily work with TypeScript, React, and Next.js on the frontend, paired with Node.js and relational databases on the backend. I care deeply about web performance, accessibility, and readable code that teams love maintaining.",
      "Outside of work, I enjoy exploring new developer tools, shipping side projects, and iterating on ideas that remove everyday friction.",
    ],
    downloadCv: "Download Resume (PDF)",
    highlights: [
      { label: "Focus", value: "Product & Performance" },
      { label: "Languages", value: "Spanish (Native) · English (Fluent)" },
      { label: "Work style", value: "Remote / Hybrid" },
    ],
  },
  experience: {
    eyebrow: "Career",
    title: "Work experience",
    items: [
      {
        id: "exp-1",
        role: "Full Stack Developer",
        company: "Tech Studio / Sample Company",
        period: "2024 — Present",
        location: "Remote",
        summary:
          "End-to-end development of SaaS web applications collaborating closely with design and product teams.",
        highlights: [
          "Cut initial page load times by 40% by migrating critical views to Server Components and optimizing SQL queries.",
          "Built a reusable React & Tailwind component library adopted across 3 internal products.",
          "Delivered authentication, billing, and webhook pipelines backed by automated test suites.",
        ],
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Vercel"],
      },
      {
        id: "exp-2",
        role: "Frontend Developer",
        company: "Sample Digital Agency",
        period: "2022 — 2024",
        location: "Buenos Aires / Hybrid",
        summary:
          "Built interactive websites, dashboards, and e-commerce storefronts for international clients.",
        highlights: [
          "Partnered directly with Figma designers to ship pixel-accurate, accessible (WCAG AA) interfaces.",
          "Automated CI/CD and per-PR preview deployments using GitHub Actions and Vercel.",
        ],
        stack: ["React", "TypeScript", "REST APIs", "Figma", "GitHub Actions"],
      },
    ],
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
          { name: "React" },
          { name: "Next.js" },
          { name: "Tailwind CSS" },
          { name: "HTML5 & CSS3" },
          { name: "Framer Motion" },
        ],
      },
      {
        id: "backend",
        title: "Backend",
        items: [
          { name: "Node.js" },
          { name: "Express / Fastify" },
          { name: "REST & GraphQL" },
          { name: "Prisma / Drizzle" },
          { name: "Auth (JWT / OAuth)" },
        ],
      },
      {
        id: "data",
        title: "Databases & Cloud",
        items: [
          { name: "PostgreSQL" },
          { name: "MongoDB" },
          { name: "Redis" },
          { name: "Vercel" },
          { name: "Docker" },
        ],
      },
      {
        id: "tools",
        title: "Tools & Workflow",
        items: [
          { name: "Git & GitHub" },
          { name: "CI/CD" },
          { name: "Vitest / Playwright" },
          { name: "Linux / CLI" },
          { name: "Figma" },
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
    roleLabel: "My role",
    highlightsLabel: "Key highlights",
    closeModal: "Close",
    items: [
      {
        id: "pulse-analytics",
        title: "Pulse Analytics",
        category: "personal",
        role: "Creator & Full Stack Developer",
        year: "2026",
        shortDescription:
          "Lightweight, privacy-first web analytics dashboard built for indie makers and SaaS teams.",
        fullDescription:
          "Designed and built a cookie-free analytics platform to monitor real-time traffic, conversion funnels, and page performance with a tracking script under 2 KB.",
        highlights: [
          "Low-latency event ingestion with daily rollups in PostgreSQL.",
          "Responsive UI featuring interactive charts, custom date ranges, and CSV exports.",
          "Multi-workspace authentication and per-project API keys.",
        ],
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Vercel"],
        repoUrl: "https://github.com/tu-usuario/pulse-analytics",
        demoUrl: "https://pulse-analytics.example.com",
        accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
      },
      {
        id: "devboard-collab",
        title: "DevBoard",
        category: "collaboration",
        role: "Frontend Lead (Team of 4)",
        year: "2025",
        shortDescription:
          "Real-time collaborative issue tracker with keyboard-first workflows for engineering teams.",
        fullDescription:
          "Led the frontend architecture for a sprint management tool built around modern agile workflows, prioritizing snappy interactions and resilient state sync.",
        highlights: [
          "Smooth drag-and-drop with optimistic UI updates and WebSocket synchronization.",
          "Command palette (⌘K) and full keyboard navigation.",
          "Role-based permissions and GitHub webhook integrations.",
        ],
        stack: ["React", "TypeScript", "Node.js", "WebSockets", "Redis"],
        repoUrl: "https://github.com/tu-usuario/devboard",
        demoUrl: "https://devboard.example.com",
        accent: "from-sky-500/20 via-indigo-500/10 to-transparent",
      },
      {
        id: "finflow-app",
        title: "FinFlow",
        category: "personal",
        role: "Full Stack Developer",
        year: "2025",
        shortDescription:
          "Multi-currency personal finance app with smart budgets and monthly insights.",
        fullDescription:
          "Built to simplify tracking expenses across multiple currencies (ARS/USD/EUR) with automated exchange rates, quick categorization, and savings projections.",
        highlights: [
          "Multi-currency support with automatically refreshed exchange rates.",
          "CSV bank statement import and recurring expense detection.",
          "Installable mobile PWA with native dark mode.",
        ],
        stack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
        repoUrl: "https://github.com/tu-usuario/finflow",
        demoUrl: "https://finflow.example.com",
        accent: "from-amber-500/20 via-orange-500/10 to-transparent",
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
