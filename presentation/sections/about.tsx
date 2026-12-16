"use client";

import { useLocale } from "@/shared/i18n";
import { Reveal } from "@/presentation/components/motion/reveal";
import { Section } from "@/presentation/components/ui/section";

export function About() {
  const { t } = useLocale();

  return (
    <Section id="about" title={t.about.title}>
      <div className="space-y-4">
        {t.about.paragraphs.map((p, i) => (
          <Reveal as="p" key={p} delay={i * 0.08}>
            {p}
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.15}>
        <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
          {t.about.facts.map((fact) => (
            <div key={fact.label} className="bg-card p-4">
              <dt className="sr-only">{fact.label}</dt>
              <dd>
                <span className="block font-bold text-ink">{fact.value}</span>
                <span className="text-xs text-muted">{fact.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
