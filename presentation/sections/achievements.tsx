"use client";

import { motion } from "framer-motion";
import {
  ExternalLink,
  Award,
  BookOpen,
  Trophy,
  Code,
  Star,
} from "lucide-react";
import { useLocale } from "@/shared/i18n";
import { Section } from "@/presentation/components/ui/section";

const iconMap: Record<string, typeof Code> = {
  opensource: Code,
  certification: Award,
  hackathon: Trophy,
  publication: BookOpen,
  recognition: Star,
};

export function Achievements() {
  const { t } = useLocale();

  if (t.achievements.items.length === 0) return null;

  return (
    <Section
      id="achievements"
      title={t.achievements.title}
      subtitle={t.achievements.subtitle}
      ambient="achievements"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {t.achievements.items.map((ach, idx) => {
          const Icon = iconMap[ach.type] || Star;
          return (
            <motion.a
              key={ach.id}
              href={ach.link || "#"}
              target={ach.link ? "_blank" : undefined}
              rel={ach.link ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group flex gap-3 sm:gap-4 rounded-lg border border-neutral-800 bg-neutral-900/20 p-4 sm:p-5 transition-all duration-200 hover:border-neutral-700 hover:bg-neutral-900/40"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-neutral-800 text-neutral-400">
                <Icon size={18} />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-neutral-200">
                    {ach.title}
                  </span>
                  <span className="text-xs text-neutral-600">{ach.year}</span>
                </div>
                <p className="text-sm text-neutral-500">{ach.description}</p>
                <span className="inline-block text-xs text-neutral-600">
                  {t.achievements.typeLabels[ach.type]}
                </span>
              </div>
              {ach.link && (
                <ExternalLink
                  size={14}
                  className="mt-1 shrink-0 text-neutral-700 transition-colors group-hover:text-neutral-400"
                />
              )}
            </motion.a>
          );
        })}
      </div>
    </Section>
  );
}
