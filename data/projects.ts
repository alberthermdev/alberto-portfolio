import type { Project } from "@/domain/types";

export const projectsData: Project[] = [
  {
    id: "plan2040",
    name: "Plan 2040 CRM App",
    description:
      "CRM web platform and React Native mobile app for large-scale community and client operations, at Exagono Software.",
    problem:
      "Large-scale community and client operations needed one platform to manage relationships, services, and follow-ups without duplicated work across teams.",
    solution:
      "Delivered React (web) and React Native (mobile) modules in TypeScript for client and community workflows, backed by a shared UI kit and a hardened API and data-sync layer.",
    result:
      "A shared UI kit of 30+ components cut duplicated frontend work by ~25%. Data-sync and API client optimizations reduced unnecessary network requests by ~20%.",
    learnings: [
      "A shared UI kit pays off only with clear ownership, docs, and review standards",
      "Most perceived slowness came from redundant requests, not rendering",
      "AI-assisted coding is fastest when paired with strict linting and code reviews",
    ],
    technologies: [
      "React",
      "React Native",
      "TypeScript",
      "Design Systems",
      "REST APIs",
      "Cursor / Claude Code",
    ],
    architecture:
      "React web app and React Native mobile app in TypeScript, shared component library (UI kit), typed API client layer, ESLint and code-review standards, AI-assisted development workflow.",
    challenges: ["Shared UI kit governance", "Data-sync efficiency"],
    links: {},
    featured: true,
    year: 2025,
  },
  {
    id: "spin-oxxo",
    name: "Spin by OXXO",
    description:
      "FEMSA's consumer fintech app (iOS/Android) for digital accounts, transfers, and payments, used by millions in Mexico.",
    problem:
      "A high-traffic fintech app needed fast, reliable money-movement flows and releases that would not regress for millions of users.",
    solution:
      "Shipped account, transfer, and payment flows with React Native and TypeScript, built reusable screen, form, and navigation patterns, and added quality gates to CI.",
    result:
      "~25% less repetitive UI work through reusable patterns, ~20% fewer recurring regressions with Jest + SonarCloud gates, and ~20% faster startup and rendering on high-traffic screens.",
    learnings: [
      "Quality gates in CI are cheaper than hot-fixes in fintech",
      "Startup performance needs profiling of both the JS and native layers",
      "Reusable form and navigation patterns keep large teams consistent",
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "Jest",
      "SonarCloud",
      "Bitrise",
      "Monorepo",
    ],
    architecture:
      "Modular React Native monorepo, typed navigation and state management, Bitrise CI with Jest and SonarCloud quality gates, REST API integration.",
    challenges: ["Release quality at scale", "Startup performance"],
    links: {},
    featured: true,
    year: 2024,
  },
  {
    id: "ibuild-platform",
    name: "iBUILD Platform",
    description:
      "Construction-tech platform connecting homeowners, contractors, and suppliers with milestone-based digital payments.",
    problem:
      "Construction projects needed one place to track progress, coordinate contractors, and release payments only when milestones were verified.",
    solution:
      "Architected modular React features for projects, contractors, and milestones, and integrated project-management and digital-payment REST APIs.",
    result:
      "15+ web workflows integrated with robust loading and error states, lower cross-module coupling, and fewer recurring defects after introducing React Testing Library and peer reviews.",
    learnings: [
      "Payment flows need explicit loading, error, and retry states everywhere",
      "Module boundaries matter more than folder structure",
      "Testing user behavior beats testing implementation details",
    ],
    technologies: [
      "React",
      "TypeScript",
      "REST APIs",
      "React Testing Library",
      "Axios",
    ],
    architecture:
      "Modular React web app, reusable dashboard, form, and workflow components, REST integration layer for projects and payments.",
    challenges: ["Payment flow reliability", "Module boundaries"],
    links: {},
    featured: false,
    year: 2023,
  },
];
