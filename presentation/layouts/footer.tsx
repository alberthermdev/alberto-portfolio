"use client";

import { useLocale } from "@/shared/i18n";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-neutral-800 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-sm text-neutral-600">
          &copy; {new Date().getFullYear()} Alberto Hermosillo.{" "}
          {t.footer.copyright}
        </p>
        <div className="flex gap-6">
          <a
            href="https://github.com/alberthermdev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neutral-600 transition-colors hover:text-neutral-400"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/alberto-hermosillo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neutral-600 transition-colors hover:text-neutral-400"
          >
            LinkedIn
          </a>
          <a
            href="mailto:alberto.hermosillo.dev@gmail.com"
            className="text-sm text-neutral-600 transition-colors hover:text-neutral-400"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
