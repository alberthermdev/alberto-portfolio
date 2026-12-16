"use client";

import { useLocale } from "@/shared/i18n";

/** "Currently learning" list, shown under Skills. */
export function Learning() {
  const { t } = useLocale();

  return (
    <div>
      <h3 className="text-sm font-semibold">{t.learning.title}</h3>
      <ul className="mt-4 space-y-5">
        {t.learning.items.map((topic) => (
          <li key={topic.name}>
            <p className="text-sm font-medium text-ink">{topic.name}</p>
            <p className="mt-1 text-sm">{topic.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
