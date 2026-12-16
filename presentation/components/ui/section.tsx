import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Content section of the right column. On small screens the title sticks
 * to the top while you read the section; on desktop the sidebar nav does
 * that job, so the title is only exposed to assistive tech.
 */
export function Section({ id, title, children, className }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "mb-24 scroll-mt-16 md:mb-32 lg:mb-36 lg:scroll-mt-24",
        className,
      )}
    >
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-[color-mix(in_oklab,var(--bg)_88%,transparent)] px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2
          id={`${id}-title`}
          className="text-sm font-bold tracking-wide text-ink"
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}
