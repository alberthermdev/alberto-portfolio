"use client";

import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";
import { AmbientScene } from "@/presentation/components/ui/scenes/ambient-scene";
import type { SceneVariant } from "@/presentation/components/ui/scenes/ambient-scene";

interface SectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  ambient?: SceneVariant;
}

export function Section({
  id,
  title,
  subtitle,
  children,
  className,
  ambient,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative py-16 md:py-24 lg:py-32", className)}
    >
      {ambient && <AmbientScene variant={ambient} />}
      <div className="relative mx-auto max-w-6xl px-6">
        {title && (
          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-neutral-100 md:text-4xl">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-3 max-w-2xl text-lg text-neutral-500">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-16">
      <h2 className="text-3xl font-bold tracking-tight text-neutral-100 md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-lg text-neutral-500">{subtitle}</p>
      )}
    </div>
  );
}
