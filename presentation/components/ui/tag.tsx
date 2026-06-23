import { cn } from "@/shared/utils/cn";

interface TagProps {
  children: string;
  className?: string;
}

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md bg-neutral-800/60 px-2 py-0.5 text-xs font-medium text-neutral-300",
        className,
      )}
    >
      {children}
    </span>
  );
}
