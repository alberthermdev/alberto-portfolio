"use client";

import { useLocale } from "@/shared/i18n";

export function SkipLink() {
  const { locale } = useLocale();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:border focus:border-line focus:bg-bg focus:px-4 focus:py-2 focus:text-ink"
    >
      {locale === "es" ? "Saltar al contenido" : "Skip to content"}
    </a>
  );
}
