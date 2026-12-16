export interface Dictionary {
  meta: {
    title: string;
    titleTemplate: string;
    description: string;
    keywords: string[];
    ogTitle: string;
    ogDescription: string;
  };
  nav: { label: string; href: string }[];
  hero: {
    status: string;
    name: string;
    title: string;
    description: string;
    location: string;
    github: string;
    linkedin: string;
    viewProjects: string;
    downloadCV: string;
    contactCta: string;
  };
  about: {
    title: string;
    statement: string;
    paragraphs: [string, string, string];
    facts: { value: string; label: string }[];
    photoHint: string;
  };
  skills: {
    title: string;
    subtitle: string;
    categories: {
      frontend: string;
      backend: string;
      ai: string;
      tools: string;
    };
    legendCore: string;
    legendOther: string;
  };
  projects: {
    title: string;
    subtitle: string;
    problem: string;
    solution: string;
    result: string;
    architecture: string;
    learnings: string;
    viewCase: string;
    closeCase: string;
    items: {
      id: string;
      name: string;
      description: string;
      problem: string;
      solution: string;
      result: string;
      learnings: string[];
      technologies: string[];
      architecture: string;
      links: { github?: string; demo?: string };
      featured: boolean;
      year: number;
    }[];
  };
  experience: {
    title: string;
    subtitle: string;
    present: string;
    viewResume: string;
    items: {
      id: string;
      company: string;
      role: string;
      startDate: string;
      endDate: string | null;
      technologies: string[];
      achievements: string[];
      impact: string;
    }[];
  };
  achievements: {
    title: string;
    subtitle: string;
    typeLabels: Record<string, string>;
    items: {
      id: string;
      title: string;
      description: string;
      type: string;
      year: number;
      link?: string;
    }[];
  };
  learning: {
    title: string;
    subtitle: string;
    items: { name: string; description: string }[];
  };
  contact: {
    title: string;
    headline: string;
    description: string;
    emailLabel: string;
    emailDesc: string;
    githubLabel: string;
    githubDesc: string;
    linkedinLabel: string;
    linkedinDesc: string;
    copyEmail: string;
    copied: string;
    writeEmail: string;
  };
  footer: {
    copyright: string;
  };
}
