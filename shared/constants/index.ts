import type { NavLink } from "@/shared/types";

export const SITE = {
  name: "Alberto Hermosillo",
  url: "https://alberto-hermosillo.dev",
  description: "Frontend Software Engineer & Mobile Developer",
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
  linkedin: "https://linkedin.com/in/alberto-hermosillo",
} as const;
