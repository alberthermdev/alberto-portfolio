"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/shared/i18n";
import { Section } from "@/presentation/components/ui/section";
import { Tag } from "@/presentation/components/ui/tag";
import { skillsData } from "@/data/skills";
import type { SkillCategory } from "@/domain/types";

const categories: SkillCategory[] = [
  "Frontend",
  "Backend",
  "AI",
  "Herramientas",
];

const categoryIcons: Record<string, string> = {
  Frontend: "{ }",
  Backend: "</>",
  AI: "✦",
  Herramientas: "🔧",
};

const categoryKeyMap: Record<string, "frontend" | "backend" | "ai" | "tools"> =
  {
    Frontend: "frontend",
    Backend: "backend",
    AI: "ai",
    Herramientas: "tools",
  };

export function Skills() {
  const { t } = useLocale();

  return (
    <Section
      id="skills"
      title={t.skills.title}
      subtitle={t.skills.subtitle}
      ambient="skills"
    >
      <div className="grid gap-8 sm:grid-cols-2">
        {categories.map((category, catIdx) => {
          const skills = skillsData.filter((s) => s.category === category);
          const catKey = categoryKeyMap[category];
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: catIdx * 0.08 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-600">
                  {categoryIcons[category]}
                </span>
                <h3 className="text-sm font-medium text-neutral-300">
                  {t.skills.categories[catKey]}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <div key={skill.name} className="group relative">
                    <Tag>{skill.name}</Tag>
                    <div className="pointer-events-none absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-neutral-800 opacity-0 transition-all group-hover:opacity-100">
                      <div
                        className="h-full rounded-full bg-blue-500 transition-all duration-700"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
