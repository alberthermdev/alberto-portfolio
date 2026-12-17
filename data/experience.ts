import type { Experience } from "@/domain/types";

export const experienceData: Experience[] = [
  {
    id: "exp-1",
    company: "Exagono Software",
    role: "Frontend Engineer · React · React Native",
    startDate: "2025-06",
    endDate: null,
    technologies: [
      "React",
      "React Native",
      "TypeScript",
      "Design Systems",
      "REST APIs",
      "Cursor / Claude Code",
    ],
    achievements: [
      "Delivered 10+ React and React Native modules in TypeScript for client and community workflows on web and mobile",
      "Built a shared UI kit of 30+ reusable components, cutting duplicated web and mobile work by ~25%",
      "Optimized data-sync and API client layers, reducing unnecessary network requests by ~20%",
      "Adopted AI-assisted development (Cursor, Claude Code, Codex) to speed up refactors and test writing",
    ],
    impact:
      "Plan 2040 CRM App — web platform and React Native mobile app for large-scale community and client operations.",
    type: "work",
  },
  {
    id: "exp-2",
    company: "Spin by OXXO (FEMSA)",
    role: "Frontend Engineer · React Native",
    startDate: "2023-07",
    endDate: "2025-05",
    technologies: [
      "React Native",
      "TypeScript",
      "Jest",
      "SonarCloud",
      "Bitrise",
      "Monorepo",
    ],
    achievements: [
      "Shipped production account, transfer, and payment flows with React Native, TypeScript, navigation, and state management",
      "Created reusable screen, form, and navigation patterns, cutting repetitive UI work by ~25%",
      "Added Jest + SonarCloud quality gates to the CI pipeline, reducing recurring regressions by ~20%",
      "Improved app startup and render performance by ~20% on high-traffic fintech screens",
    ],
    impact:
      "Consumer fintech app (iOS/Android) for digital accounts, transfers, and payments used by millions in Mexico.",
    type: "work",
  },
  {
    id: "exp-3",
    company: "iBUILD Global, Inc.",
    role: "Frontend Engineer · React",
    startDate: "2022-09",
    endDate: "2023-07",
    technologies: [
      "React",
      "TypeScript",
      "REST APIs",
      "React Testing Library",
      "Axios",
    ],
    achievements: [
      "Architected modular React features for projects, contractors, and milestones, reducing cross-module coupling",
      "Integrated project-management and digital-payment REST APIs across 15+ workflows with robust loading and error states",
      "Introduced React Testing Library and peer reviews, reducing recurring frontend defects",
    ],
    impact:
      "Construction-tech platform connecting homeowners, contractors, and suppliers with milestone-based digital payments.",
    type: "work",
  },
  {
    id: "exp-4",
    company: "Cotemar, S.A. de C.V.",
    role: "Frontend Engineer · React Native",
    startDate: "2021-07",
    endDate: "2022-09",
    technologies: ["React Native", "TypeScript", "REST APIs", "Design Tokens"],
    achievements: [
      "Built authentication, payroll, roll-call, and appointment features with TypeScript validation and REST integration",
      "Maintained shared components and design tokens for Rewards, notifications, and vessel/port information modules",
      "Optimized list and image rendering for smooth performance on mid-range field devices",
    ],
    impact:
      "Mobile app (iOS/Android) for employees and suppliers of an offshore oil & gas services company.",
    type: "work",
  },
];
