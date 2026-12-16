"use client";

import { useLocale } from "@/shared/i18n";
import { Reveal } from "@/presentation/components/motion/reveal";
import { Section } from "@/presentation/components/ui/section";
import { Tag } from "@/presentation/components/ui/tag";
import { skillsData } from "@/data/skills";
import type { SkillCategory } from "@/domain/types";
import { Achievements } from "./achievements";
import { Learning } from "./learning";

const CORE_LEVEL = 85;

const categories: {
  id: SkillCategory;
  key: "frontend" | "backend" | "ai" | "tools";
}[] = [
  { id: "Frontend", key: "frontend" },
  { id: "Backend", key: "backend" },
  { id: "AI", key: "ai" },
  { id: "Herramientas", key: "tools" },
];

export function Skills() {
  const { t } = useLocale();

  return (
    <Section id="skills" title={t.skills.title}>
      <p>{t.skills.subtitle}</p>
      <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
        <span className="flex items-center gap-2">
          <Tag tone="core">React</Tag> {t.skills.legendCore}
        </span>
        <span className="flex items-center gap-2">
          <Tag>Docker</Tag> {t.skills.legendOther}
        </span>
      </div>

      <dl className="mt-8 divide-y divide-line border-y border-line">
        {categories.map(({ id, key }, i) => (
          <Reveal
            delay={i * 0.06}
            key={id}
            className="grid gap-3 py-5 sm:grid-cols-[9.5rem_1fr] sm:gap-6"
          >
            <dt className="text-sm font-semibold text-ink">
              {t.skills.categories[key]}
            </dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5">
                {skillsData
                  .filter((s) => s.category === id)
                  .map((skill) => (
                    <li key={skill.name}>
                      <Tag
                        tone={skill.level >= CORE_LEVEL ? "core" : "default"}
                      >
                        {skill.name}
                      </Tag>
                    </li>
                  ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>

      <Reveal className="mt-14 grid gap-12 sm:grid-cols-2 sm:gap-8">
        <Achievements />
        <Learning />
      </Reveal>
    </Section>
  );
}
