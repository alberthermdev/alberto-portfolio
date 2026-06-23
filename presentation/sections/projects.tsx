"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code } from "lucide-react";
import { useLocale } from "@/shared/i18n";
import { Section } from "@/presentation/components/ui/section";
import { Tag } from "@/presentation/components/ui/tag";
import { cn } from "@/shared/utils/cn";

export function Projects() {
  const { t } = useLocale();

  return (
    <Section
      id="projects"
      title={t.projects.title}
      subtitle={t.projects.subtitle}
      ambient="projects"
    >
      <div className="space-y-16 lg:space-y-24">
        {t.projects.items.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" as const }}
            className="group"
          >
            <div className="grid gap-8 lg:grid-cols-5">
              <div
                className={cn(
                  "space-y-6",
                  idx % 2 === 0
                    ? "lg:col-span-3"
                    : "lg:col-span-3 lg:col-start-3",
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <h3 className="text-2xl font-bold text-neutral-100">
                      {project.name}
                    </h3>
                    <div className="flex gap-2">
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-neutral-600 transition-colors hover:text-neutral-400"
                          aria-label={`${project.name} GitHub repository`}
                        >
                          <Code size={18} />
                        </a>
                      )}
                      {project.links.demo && (
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-neutral-600 transition-colors hover:text-neutral-400"
                          aria-label={`${project.name} demo`}
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-lg leading-relaxed text-neutral-300">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-3 rounded-lg border border-neutral-800 bg-neutral-900/30 p-4 sm:p-5">
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                      {t.projects.problem}
                    </span>
                    <p className="mt-1 text-sm text-neutral-400">
                      {project.problem}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                      {t.projects.solution}
                    </span>
                    <p className="mt-1 text-sm text-neutral-400">
                      {project.solution}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                      {t.projects.result}
                    </span>
                    <p className="mt-1 text-sm text-blue-400/80">
                      {project.result}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-neutral-800 bg-neutral-900/30 p-4 sm:p-4">
                  <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                    {t.projects.architecture}
                  </span>
                  <p className="mt-1 text-sm text-neutral-400">
                    {project.architecture}
                  </p>
                </div>

                <div className="space-y-3">
                  {project.learnings.length > 0 && (
                    <div>
                      <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                        {t.projects.learnings}
                      </span>
                      <ul className="mt-2 space-y-1">
                        {project.learnings.map((l, i) => (
                          <li
                            key={i}
                            className="flex gap-2 text-sm text-neutral-500"
                          >
                            <span className="mt-1.5 size-1 shrink-0 rounded-full bg-neutral-700" />
                            {l}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
