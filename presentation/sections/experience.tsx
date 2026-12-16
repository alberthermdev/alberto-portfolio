"use client";

import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/shared/i18n";
import { RESUME_URL } from "@/shared/constants";
import { Reveal } from "@/presentation/components/motion/reveal";
import { Section } from "@/presentation/components/ui/section";
import { Tag } from "@/presentation/components/ui/tag";

function formatMonth(date: string, locale: string) {
  const [year, month] = date.split("-").map(Number);
  const label = new Intl.DateTimeFormat(locale === "es" ? "es-MX" : "en-US", {
    month: "short",
    year: "numeric",
  }).format(new Date(year, month - 1, 1));
  const clean = label.replace(".", "");
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

export function Experience() {
  const { t, locale } = useLocale();

  return (
    <Section id="experience" title={t.experience.title}>
      <ol className="group/list space-y-3">
        {t.experience.items.map((exp, i) => (
          <Reveal
            as="li"
            delay={i * 0.06}
            key={exp.id}
            className="relative grid gap-2 rounded-lg p-0 transition-[opacity,background-color] duration-200 sm:grid-cols-[9.5rem_1fr] sm:gap-6 lg:p-5 lg:group-hover/list:opacity-50 lg:hover:!opacity-100 lg:hover:bg-card lg:hover:shadow-[0_0_0_1px_var(--line),0_8px_24px_-12px_rgb(17_17_17/0.12)]"
          >
            <p className="pt-0.5 text-xs font-medium tracking-wide text-muted tabular-nums">
              <time dateTime={exp.startDate}>
                {formatMonth(exp.startDate, locale)}
              </time>
              {" — "}
              {exp.endDate ? (
                <time dateTime={exp.endDate}>
                  {formatMonth(exp.endDate, locale)}
                </time>
              ) : (
                t.experience.present
              )}
            </p>
            <div className="pb-8 lg:pb-0">
              <h3 className="font-semibold leading-snug">
                {exp.company}
                <span className="block text-sm font-normal text-muted">
                  {exp.role}
                </span>
              </h3>
              <p className="mt-3 text-sm text-ink">{exp.impact}</p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {exp.achievements.map((a) => (
                  <li key={a} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-[0.7em] h-px w-2.5 shrink-0 bg-muted"
                    />
                    {a}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
                {exp.technologies.map((tech) => (
                  <li key={tech}>
                    <Tag tone="core">{tech}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
      <a
        href={RESUME_URL[locale]}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-10 inline-flex items-center gap-1.5 font-semibold text-ink lg:ml-5"
      >
        <span className="link">{t.experience.viewResume}</span>
        <ArrowUpRight
          size={16}
          aria-hidden
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>
    </Section>
  );
}
