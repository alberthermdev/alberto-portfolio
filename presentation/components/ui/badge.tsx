import { cn } from "@/shared/utils/cn";

interface BadgeProps {
  children: string;
  variant?: "default" | "outline" | "brand";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  const variants = {
    default: "bg-neutral-800/50 text-neutral-300 border border-neutral-700/50",
    outline: "text-neutral-400 border border-neutral-800",
    brand: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
