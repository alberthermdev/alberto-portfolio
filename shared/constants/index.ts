import type { NavLink } from "@/shared/types";

export const SITE = {
  name: "Alberto Hermosillo",
  url: "https://alberto-portfolio-liard.vercel.app",
  description: "Senior Frontend Engineer · Web & Mobile",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS = {
  github: "https://github.com/alberthermdev",
  linkedin: "https://www.linkedin.com/in/alberto-hermosillo",
  email: "alberto.hermosillo.dev@gmail.com",
} as const;

export const RESUME_URL = {
  en: "/resume.pdf",
  es: "/resume-es.pdf",
} as const;

export { GITHUB_AVATAR_URL } from "./avatar";
