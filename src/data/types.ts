export type Locale = "es" | "en";

export type ProjectCategory = "personal" | "collaboration";

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  twitter?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface TechCategory {
  id: string;
  title: string;
  items: {
    name: string;
    detail?: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  role: string;
  year: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
  documentUrl?: string;
  documentFileName?: string;
  documentLabel?: string;
  image?: string;
  accent: string;
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  profile: {
    name: string;
    role: string;
    headline: string;
    availability: string;
    available: boolean;
    location: string;
    timezone: string;
    avatar: string;
    cvUrl: string;
    cvFileName: string;
    socials: SocialLinks;
  };
  nav: {
    about: string;
    experience: string;
    stack: string;
    projects: string;
    contact: string;
    commandHint: string;
  };
  hero: {
    downloadCv: string;
    viewProjects: string;
    copyEmail: string;
    emailCopied: string;
    localTime: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    downloadCv: string;
    highlights: {
      label: string;
      value: string;
    }[];
  };
  experience: {
    eyebrow: string;
    title: string;
    items: ExperienceItem[];
  };
  stack: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: TechCategory[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      personal: string;
      collaboration: string;
    };
    categoryLabels: Record<ProjectCategory, string>;
    viewDetails: string;
    liveDemo: string;
    sourceCode: string;
    downloadReport: string;
    roleLabel: string;
    highlightsLabel: string;
    closeModal: string;
    items: ProjectItem[];
  };
  footer: {
    eyebrow: string;
    title: string;
    subtitle: string;
    copyEmail: string;
    sendEmail: string;
    rights: string;
    builtWith: string;
  };
  commandPalette: {
    placeholder: string;
    noResults: string;
    groups: {
      navigation: string;
      actions: string;
    };
    actions: {
      toggleTheme: string;
      toggleLanguage: string;
      copyEmail: string;
      downloadCv: string;
    };
  };
}
