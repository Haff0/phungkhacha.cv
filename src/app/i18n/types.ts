export type Lang = 'en' | 'vi';

export interface Stat {
  value: string;
  label: string;
}

/** Where the work was done: company job, freelance, or a personal project. */
export type Kind = 'company' | 'freelance' | 'personal';

export interface Project {
  slug: string;
  kind: Kind;
  title: string;
  subtitle: string;
  /** Year shown on the CV entry. */
  year: string;
  summary: string;
  role: string;
  tags: string[];
  /** 2–3 short bullets shown on the CV. */
  cvBullets: string[];
  context: string;
  problem: string;
  approach: string[];
  /** Steps of the flow diagram, left to right. */
  flow: string[];
  highlights: string[];
  results: Stat[];
  /** Optional delivery status bar (verified / built / planned). */
  progress?: { verified: number; built: number; planned: number };
  stack: string[];
}

export interface Dict {
  lang: Lang;
  meta: { title: string; description: string };
  /** Section titles on the CV. */
  nav: {
    summary: string;
    experience: string;
    projects: string;
    skills: string;
    education: string;
    languages: string;
    contact: string;
  };
  ui: {
    skip: string;
    toggleTheme: string;
    switchLang: string;
    switchLangLabel: string;
    viewProjects: string;
    printCv: string;
    readCaseStudy: string;
    backToProjects: string;
    nextProject: string;
    role: string;
    context: string;
    problem: string;
    approach: string;
    flow: string;
    highlights: string;
    results: string;
    stack: string;
    progress: string;
    verified: string;
    built: string;
    planned: string;
    notFoundTitle: string;
    notFoundText: string;
    goHome: string;
    builtWith: string;
    downloadPdf: string;
    github: string;
    present: string;
  };
  person: {
    name: string;
    role: string;
    location: string;
    summary: string[];
  };
  projects: Project[];
  skills: { group: string; items: string[] }[];
  experience: { period: string; title: string; org: string; kind: Kind; points: string[] }[];
  kinds: Record<Kind, string>;
  education: { period: string; title: string; org: string }[];
  languages: { name: string; level: string }[];
  contact: { heading: string; text: string; links: { label: string; href: string }[] };
}
