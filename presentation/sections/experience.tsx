"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/shared/i18n";
import { Section } from "@/presentation/components/ui/section";
import { Tag } from "@/presentation/components/ui/tag";
import { cn } from "@/shared/utils/cn";

function formatDate(date: string, locale: string) {
  const [year, month] = date.split("-");
  const months =
    locale === "en"
      ? [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ]
      : [
          "Ene",
          "Feb",
          "Mar",
          "Abr",
          "May",
          "Jun",
          "Jul",
          "Ago",
          "Sep",
          "Oct",
          "Nov",
          "Dic",
        ];
  return `${months[Number.parseInt(month) - 1]} ${year}`;
}

export function Experience() {
  const { t, locale } = useLocale();

  return (
    <Section
      id="experience"
      title={t.experience.title}
      subtitle={t.experience.subtitle}
      ambient="experience"
    >
      <div className="relative">
        <div className="absolute left-[7px] top-2 h-[calc(100%-2rem)] w-px bg-neutral-800" />

        <div className="space-y-12">
          {t.experience.items.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative pl-8"
            >
              <div
                className={cn(
                  "absolute left-0 top-2 size-[15px] rounded-full border-2 bg-neutral-950",
                  idx === 0 ? "border-blue-500" : "border-neutral-700",
                )}
              />

              <div className="space-y-4">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-100">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-neutral-400">{exp.company}</p>
                  </div>
                  <span className="text-sm text-neutral-500">
                    {formatDate(exp.startDate, locale)} &mdash;{" "}
                    {exp.endDate
                      ? formatDate(exp.endDate, locale)
                      : t.experience.present}
                  </span>
                </div>

                <ul className="space-y-2">
                  {exp.achievements.map((ach, i) => (
                    <li key={i} className="flex gap-3 text-sm text-neutral-400">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-neutral-700" />
                      {ach}
                    </li>
                  ))}
                </ul>

                <p className="rounded-lg border border-neutral-800 bg-neutral-900/20 p-3 text-sm text-blue-400/70">
                  {exp.impact}
                </p>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
