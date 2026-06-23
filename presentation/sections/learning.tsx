"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useLocale } from "@/shared/i18n";
import { Section } from "@/presentation/components/ui/section";

export function Learning() {
  const { t } = useLocale();

  return (
    <Section
      id="learning"
      title={t.learning.title}
      subtitle={t.learning.subtitle}
      ambient="learning"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {t.learning.items.map((topic, idx) => (
          <motion.div
            key={topic.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="flex gap-3 sm:gap-4 rounded-lg border border-neutral-800 bg-neutral-900/20 p-4 sm:p-5"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-neutral-800/50 text-neutral-500">
              <Sparkles size={16} />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-medium text-neutral-200">
                {topic.name}
              </h3>
              <p className="text-sm text-neutral-500">{topic.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
