import { cn } from "@/shared/utils/cn";
import { TechIcon } from "@/presentation/components/ui/tech-icon";

interface TagProps {
  children: string;
  /** "core" marks tools used daily. */
  tone?: "core" | "default";
  className?: string;
}

export function Tag({ children, tone = "default", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs leading-5",
        tone === "core" ? "bg-band text-ink" : "border border-line text-muted",
        className,
      )}
    >
      <TechIcon name={children} className="size-3 shrink-0" />
      {children}
    </span>
  );
}
