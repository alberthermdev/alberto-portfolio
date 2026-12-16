"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDownRight, Download } from "lucide-react";
import { useLocale } from "@/shared/i18n";
import {
  GITHUB_AVATAR_URL,
  RESUME_URL,
  SOCIAL_LINKS,
} from "@/shared/constants";
import { StatusBadge } from "@/presentation/components/ui/badge";
import { LocaleSwitcher } from "@/presentation/components/ui/locale-switcher";
import { ThemeToggle } from "@/presentation/components/ui/theme-toggle";
import { LinkedInIcon } from "@/presentation/components/ui/brand-icons";
import {
  SimpleIconSvg,
  siGithub,
  siGmail,
} from "@/presentation/components/ui/tech-icon";
import { Button } from "@/presentation/components/ui/button";
import { LiveClock } from "@/presentation/components/ui/live-clock";
import { revealSpring } from "@/presentation/components/motion/reveal";
import { useActiveSection } from "@/presentation/hooks/useActiveSection";
import { cn } from "@/shared/utils/cn";

/**
 * Left column: identity, in-page navigation and contact links.
 * Sticky on desktop so the visitor always knows where they are.
 */
/** Page-load entrance: each block rises in sequence (Brooks "appear"). */
function Appear({
  children,
  index,
  className,
}: {
  children: ReactNode;
  index: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...revealSpring, delay: 0.1 + index * 0.08 }}
      style={{ transformPerspective: 1200 }}
    >
      {children}
    </motion.div>
  );
}

export function Sidebar() {
  const { t, locale } = useLocale();
  const [rotation, setRotation] = useState(0);
  const sectionIds = t.nav.map((l) => l.href.slice(1));
  const activeId = useActiveSection(sectionIds);

  return (
    <header className="pt-12 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:gap-8 lg:py-20">
      <div>
        <Appear index={0} className="flex items-start justify-between gap-4">
          <div className="[perspective:600px]">
            {/* Coin-flip avatar, same photo as GitHub */}
            <motion.button
              type="button"
              onClick={() => setRotation((r) => r + 720)}
              animate={{ rotateY: rotation }}
              transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
              aria-label={t.about.photoHint}
              title={t.about.photoHint}
              className="relative block size-16 overflow-hidden rounded-full border border-line"
            >
              <Image
                src={GITHUB_AVATAR_URL}
                alt={t.hero.name}
                fill
                unoptimized
                priority
                sizes="64px"
                className="object-cover"
              />
            </motion.button>
          </div>
          <div className="flex items-center gap-4">
            <LiveClock place={t.hero.location.split(",")[0] + ", MX"} />
            <div className="flex items-center gap-2">
              <LocaleSwitcher />
              <ThemeToggle />
            </div>
          </div>
        </Appear>

        <Appear index={1}>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
            {t.hero.name}
          </h1>
        </Appear>
        <Appear index={2}>
          <p className="mt-3 text-lg font-medium text-ink">{t.hero.title}</p>
        </Appear>
        <Appear index={3}>
          <p className="mt-4 max-w-xs leading-relaxed">{t.about.statement}</p>
        </Appear>
        <Appear index={4}>
          <StatusBadge className="mt-6">{t.hero.status}</StatusBadge>
        </Appear>
        <Appear index={5} className="mt-7 flex flex-wrap gap-3">
          <Button
            href={RESUME_URL[locale]}
            download
            icon={<Download size={16} />}
          >
            {t.hero.downloadCV}
          </Button>
          <Button
            variant="secondary"
            href="#contact"
            icon={<ArrowDownRight size={16} />}
          >
            {t.hero.contactCta}
          </Button>
        </Appear>

        <nav
          aria-label={locale === "es" ? "Secciones" : "Sections"}
          className="hidden lg:block"
        >
          <ul className="mt-10 w-max">
            {t.nav.map((link, i) => {
              const active = activeId === link.href.slice(1);
              return (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...revealSpring, delay: 0.5 + i * 0.06 }}
                >
                  <a
                    href={link.href}
                    aria-current={active ? "location" : undefined}
                    className="group flex items-center py-2"
                  >
                    <motion.span
                      aria-hidden
                      className={cn(
                        "mr-4 h-px transition-colors",
                        active ? "bg-ink" : "bg-muted group-hover:bg-ink",
                      )}
                      initial={false}
                      animate={{ width: active ? 64 : 32 }}
                      whileHover={{ width: 64 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                    <span
                      className={cn(
                        "text-xs font-bold tracking-widest transition-colors",
                        active ? "text-ink" : "text-muted group-hover:text-ink",
                      )}
                    >
                      {link.label}
                    </span>
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </nav>
      </div>

      <Appear
        index={6}
        className="mt-8 flex flex-wrap items-center gap-5 lg:mt-0"
      >
        <a
          href={SOCIAL_LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          className="text-muted transition-colors hover:text-ink"
        >
          <SimpleIconSvg icon={siGithub} className="size-5" />
        </a>
        <a
          href={SOCIAL_LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          className="text-muted transition-colors hover:text-ink"
        >
          <LinkedInIcon className="size-5" />
        </a>
        <a
          href={`mailto:${SOCIAL_LINKS.email}`}
          aria-label="Email"
          title={SOCIAL_LINKS.email}
          className="text-muted transition-colors hover:text-ink"
        >
          <SimpleIconSvg icon={siGmail} className="size-5" />
        </a>
      </Appear>
    </header>
  );
}
