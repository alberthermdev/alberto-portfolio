"use client";

import { useLocale, locales, localeFullNames } from "@/shared/i18n";
import { cn } from "@/shared/utils/cn";

/** Two-option segmented switch: the current language is always visible. */
export function LocaleSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      role="group"
      aria-label="Language"
      className="flex h-8 items-center rounded-md border border-line p-0.5 text-xs font-medium"
    >
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          title={localeFullNames[l]}
          className={cn(
            "h-full rounded px-2 uppercase transition-colors",
            locale === l ? "bg-hover text-ink" : "text-muted hover:text-ink",
          )}
        >
          <span aria-hidden>{l}</span>
          <span className="sr-only">{localeFullNames[l]}</span>
        </button>
      ))}
    </div>
  );
}
