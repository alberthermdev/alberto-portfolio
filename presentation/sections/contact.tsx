"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Download, Mail } from "lucide-react";
import { useLocale } from "@/shared/i18n";
import { RESUME_URL, SOCIAL_LINKS } from "@/shared/constants";
import { Button } from "@/presentation/components/ui/button";
import { Reveal } from "@/presentation/components/motion/reveal";
import { Section } from "@/presentation/components/ui/section";

export function Contact() {
  const { t, locale } = useLocale();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(id);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${SOCIAL_LINKS.email}`;
    }
  };

  return (
    <Section id="contact" title={t.contact.title}>
      <Reveal>
        <p className="text-2xl font-semibold tracking-tight text-ink">
          {t.contact.headline}
        </p>
        <p className="mt-4">{t.contact.description}</p>

        <button
          type="button"
          onClick={copyEmail}
          className="group mt-8 flex w-full flex-col items-start gap-2 rounded-xl border border-line bg-card px-5 py-4 text-left transition-colors hover:border-[var(--line-strong)] hover:bg-hover sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="min-w-0 font-medium break-all text-ink">
            {SOCIAL_LINKS.email}
          </span>
          <span className="flex shrink-0 items-center gap-2 text-xs text-muted">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={copied ? "copied" : "copy"}
                initial={{ y: 8, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -8, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex items-center gap-2"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-signal" aria-hidden />
                    {t.contact.copied}
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden />
                    {t.contact.copyEmail}
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </span>
        </button>
        <p role="status" aria-live="polite" className="sr-only">
          {copied ? t.contact.copied : ""}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            href={`mailto:${SOCIAL_LINKS.email}`}
            icon={<Mail size={16} />}
          >
            {t.contact.writeEmail}
          </Button>
          <Button
            variant="secondary"
            href={RESUME_URL[locale]}
            download
            icon={<Download size={16} />}
          >
            {t.hero.downloadCV}
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
