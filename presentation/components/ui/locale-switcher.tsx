"use client";

import {
  useLocale,
  locales,
  localeLabels,
  localeFullNames,
} from "@/shared/i18n";
import { Globe } from "lucide-react";

export function LocaleSwitcher() {
  const { locale, setLocale } = useLocale();

  const nextLocale = locales.find((l) => l !== locale)!;

  return (
    <button
      onClick={() => setLocale(nextLocale)}
      className="flex h-8 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-300"
      aria-label={`Switch language to ${localeFullNames[nextLocale]}`}
      title={localeFullNames[nextLocale]}
    >
      <Globe size={14} />
      <span>{localeLabels[locale]}</span>
    </button>
  );
}
