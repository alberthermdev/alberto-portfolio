import {
  siAxios,
  siBitrise,
  siClaude,
  siCursor,
  siDocker,
  siEslint,
  siExpo,
  siFigma,
  siFirebase,
  siGithub,
  siGraphql,
  siHtml5,
  siJavascript,
  siJest,
  siJira,
  siLaravel,
  siModelcontextprotocol,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siRedux,
  siTailwindcss,
  siTestinglibrary,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

/** Technology name (as written in the content) → Simple Icons glyph. */
const iconByName: Record<string, SimpleIcon> = {
  React: siReact,
  "React Native": siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  "JavaScript (ES6+)": siJavascript,
  "HTML5 / CSS3": siHtml5,
  "Tailwind CSS": siTailwindcss,
  Expo: siExpo,
  "Redux Toolkit": siRedux,
  "Node.js": siNodedotjs,
  "Laravel (PHP)": siLaravel,
  GraphQL: siGraphql,
  PostgreSQL: siPostgresql,
  Firebase: siFirebase,
  Cursor: siCursor,
  "Claude Code": siClaude,
  "Cursor / Claude Code": siCursor,
  MCP: siModelcontextprotocol,
  Jest: siJest,
  "React Testing Library": siTestinglibrary,
  Bitrise: siBitrise,
  "Bitrise (CI/CD)": siBitrise,
  "Git / GitHub": siGithub,
  Docker: siDocker,
  ESLint: siEslint,
  "ESLint / Prettier": siEslint,
  Figma: siFigma,
  "Jira / Scrum": siJira,
  Axios: siAxios,
};

interface IconProps {
  icon: SimpleIcon;
  className?: string;
  title?: string;
}

/** Renders a Simple Icons glyph in the current text color. */
export function SimpleIconSvg({ icon, className, title }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={icon.path} />
    </svg>
  );
}

export function TechIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const icon = iconByName[name];
  if (!icon) return null;
  return <SimpleIconSvg icon={icon} className={className} />;
}

export { siGithub, siGmail } from "simple-icons";
