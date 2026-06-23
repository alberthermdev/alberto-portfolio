"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/shared/i18n";
import { Section } from "@/presentation/components/ui/section";

export function About() {
  const { t } = useLocale();

  return (
    <Section id="about" title={t.about.title} ambient="about">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, ease: "easeOut" as const }}
        className="max-w-3xl space-y-6 text-base leading-relaxed text-neutral-400"
      >
        {t.about.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </motion.div>
    </Section>
  );
}
