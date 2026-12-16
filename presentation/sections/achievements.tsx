"use client";

import { useLocale } from "@/shared/i18n";

/** Certifications list, shown under Skills. */
export function Achievements() {
  const { t } = useLocale();
  if (t.achievements.items.length === 0) return null;

  return (
    <div>
      <h3 className="text-sm font-semibold">{t.achievements.title}</h3>
      <ul className="mt-4 space-y-5">
        {t.achievements.items.map((item) => (
          <li key={item.id}>
            <p className="text-sm font-medium text-ink">
              {item.title}
              <span className="ml-2 text-xs font-normal text-muted tabular-nums">
                Ironhack, {item.year}
              </span>
            </p>
            <p className="mt-1 text-sm">{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
