"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Download, CodeXml, Globe } from "lucide-react";
import { useLocale } from "@/shared/i18n";
import { Button } from "@/presentation/components/ui/button";
import { Badge } from "@/presentation/components/ui/badge";
import { HeroScene } from "@/presentation/components/ui/hero-scene";

export function Hero() {
  const { t, locale } = useLocale();
  const [rotation, setRotation] = useState(0);

  function handleFlip() {
    setRotation((prev) => prev + 720);
  }

  const stagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" as const },
    },
  };

  return (
    <section className="relative flex min-h-svh items-center justify-center px-6 pt-24">
      <div className="mx-auto w-full max-w-3xl">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.div variants={fadeUp}>
            <Badge variant="brand" className="mb-6">
              {t.hero.status}
            </Badge>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="relative flex justify-center"
          >
            <div
              className="relative size-24 sm:size-28 md:size-32"
              style={{ perspective: 600 }}
            >
              <HeroScene />
              <motion.div
                className="absolute inset-0 cursor-pointer"
                animate={{ rotateY: rotation }}
                transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
                onClick={handleFlip}
              >
                <div className="absolute inset-0 overflow-hidden rounded-full border-2 border-neutral-700">
                  <Image
                    src="/profile.jpg"
                    alt={t.hero.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 96px, (max-width: 768px) 112px, 128px"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-bold leading-tight tracking-tight text-neutral-100 sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {t.hero.name}
            <span className="block mt-2 text-neutral-500 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal">
              {t.hero.title}
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-2xl text-lg leading-relaxed text-neutral-400 sm:text-xl"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <span className="text-sm text-neutral-500">{t.hero.location}</span>
            <span className="text-neutral-700">&middot;</span>
            <a
              href="https://github.com/alberthermdev"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-neutral-500 transition-colors hover:text-neutral-300"
            >
              <CodeXml size={14} />
              {t.hero.github}
            </a>
            <span className="text-neutral-700">&middot;</span>
            <a
              href="https://linkedin.com/in/alberto-hermosillo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-neutral-500 transition-colors hover:text-neutral-300"
            >
              <Globe size={14} />
              {t.hero.linkedin}
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 pt-4">
            <Button href="#projects" icon={<ArrowDown size={16} />}>
              {t.hero.viewProjects}
            </Button>
            <Button
              variant="outline"
              href={locale === "es" ? "/resume-es.pdf" : "/resume.pdf"}
              icon={<Download size={16} />}
            >
              {t.hero.downloadCV}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
