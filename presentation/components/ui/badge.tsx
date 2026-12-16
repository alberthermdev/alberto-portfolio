import { cn } from "@/shared/utils/cn";

/** Availability line with a softly pulsing "live" dot. */
export function StatusBadge({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-sm text-ink-soft",
        className,
      )}
    >
      <span aria-hidden className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-50 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-signal" />
      </span>
      {children}
    </span>
  );
}
