"use client";

import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/shared/utils/cn";

interface ButtonSharedProps {
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
  className?: string;
  children?: ReactNode;
}

type ButtonProps = ButtonSharedProps & {
  href?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "href"> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "type">;

const base =
  "inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium whitespace-nowrap transition-[background-color,color,opacity,transform] duration-500 ease-[cubic-bezier(0.44,0,0.56,1)] disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary: "bg-ink text-on-ink hover:opacity-85 active:scale-[0.98]",
  secondary:
    "bg-band text-ink hover:bg-[color-mix(in_oklab,var(--band)_82%,var(--ink))] active:scale-[0.98]",
  ghost: "text-ink-soft hover:bg-hover hover:text-ink",
} as const;

export function Button({
  variant = "primary",
  icon,
  className,
  children,
  href,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], className);
  const content = (
    <>
      {icon && (
        <span aria-hidden className="flex size-4 items-center justify-center">
          {icon}
        </span>
      )}
      {children}
    </>
  );
  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={classes}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
