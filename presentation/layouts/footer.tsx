"use client";

import { useLocale } from "@/shared/i18n";

export function Footer() {
  const { t, locale } = useLocale();

  return (
    <footer className="pb-16 text-xs text-muted sm:pb-0">
      <p className="max-w-md">
        {locale === "es"
          ? "Diseñado y desarrollado por Alberto Hermosillo con Next.js, Tailwind CSS y Motion. Tipografía: Fira Code."
          : "Designed and built by Alberto Hermosillo with Next.js, Tailwind CSS and Motion. Set in Fira Code."}
      </p>
      <p className="mt-2">
        &copy; {new Date().getFullYear()} Alberto Hermosillo.{" "}
        {t.footer.copyright}
      </p>
    </footer>
  );
}
