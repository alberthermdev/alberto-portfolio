"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useLocale } from "@/shared/i18n";
import { Reveal } from "@/presentation/components/motion/reveal";
import { Section } from "@/presentation/components/ui/section";
import { Tag } from "@/presentation/components/ui/tag";

export function Projects() {
  const { t } = useLocale();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <Section id="projects" title={t.projects.title}>
      <p className="mb-8">{t.projects.subtitle}</p>
      <ul className="group/list space-y-3">
        {t.projects.items.map((project, i) => {
          const open = openId === project.id;
          const panelId = `case-${project.id}`;
          return (
            <Reveal
              as="li"
              delay={i * 0.06}
              key={project.id}
              className="rounded-lg pb-8 transition-[opacity,background-color] duration-200 lg:p-5 lg:group-hover/list:opacity-50 lg:hover:!opacity-100 lg:hover:bg-card lg:hover:shadow-[0_0_0_1px_var(--line),0_8px_24px_-12px_rgb(17_17_17/0.12)]"
            >
              <article className="grid gap-2 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                <p className="pt-0.5 text-xs font-medium tracking-wide text-muted tabular-nums">
                  {project.year}
                </p>
                <div>
                  <h3 className="font-semibold">{project.name}</h3>
                  <p className="mt-2 text-sm">{project.description}</p>
                  <ul
                    className="mt-4 flex flex-wrap gap-1.5"
                    aria-label="Stack"
                  >
                    {project.technologies.map((tech) => (
                      <li key={tech}>
                        <Tag tone="core">{tech}</Tag>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : project.id)}
                    className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-band px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-[color-mix(in_oklab,var(--band)_80%,var(--ink))]"
                  >
                    {open ? t.projects.closeCase : t.projects.viewCase}
                    <motion.span
                      animate={{ rotate: open ? 180 : 0 }}
                      className="flex"
                    >
                      <ChevronDown size={16} aria-hidden />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <dl className="mt-5 space-y-4 border-l border-line pl-4 text-sm">
                          {(
                            [
                              [t.projects.problem, project.problem],
                              [t.projects.solution, project.solution],
                              [t.projects.result, project.result],
                              [t.projects.architecture, project.architecture],
                            ] as const
                          ).map(([label, text]) => (
                            <div key={label}>
                              <dt className="font-semibold text-ink">
                                {label}
                              </dt>
                              <dd className="mt-1">{text}</dd>
                            </div>
                          ))}
                          <div>
                            <dt className="font-semibold text-ink">
                              {t.projects.learnings}
                            </dt>
                            <dd>
                              <ul className="mt-1 space-y-1">
                                {project.learnings.map((l) => (
                                  <li key={l} className="flex gap-3">
                                    <span
                                      aria-hidden
                                      className="mt-[0.7em] h-px w-2.5 shrink-0 bg-muted"
                                    />
                                    {l}
                                  </li>
                                ))}
                              </ul>
                            </dd>
                          </div>
                        </dl>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
