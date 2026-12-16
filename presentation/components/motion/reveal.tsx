"use client";

import type { ReactNode } from "react";
import { motion, type HTMLMotionProps } from "motion/react";

/** Brooks-style spring: short, with a light bounce. */
export const revealSpring = {
  type: "spring",
  bounce: 0.2,
  duration: 0.6,
} as const;

type RevealTag = "div" | "li" | "section" | "p" | "article";

interface RevealProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  as?: RevealTag;
  delay?: number;
  /** Distance in px the element rises from. */
  y?: number;
}

/**
 * Fades and lifts content into place the first time it scrolls into view.
 * With reduced motion only the opacity changes (see MotionProvider).
 */
export function Reveal({
  children,
  as = "div",
  delay = 0,
  y = 48,
  ...props
}: RevealProps) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...revealSpring, delay }}
      style={{ transformPerspective: 1200 }}
      {...props}
    >
      {children}
    </Tag>
  );
}
