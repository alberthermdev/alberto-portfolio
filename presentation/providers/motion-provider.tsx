"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

/**
 * Global Motion defaults. `reducedMotion="user"` disables transform and
 * layout animations for people who ask their OS for reduced motion.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 260, damping: 30, mass: 0.9 }}
    >
      {children}
    </MotionConfig>
  );
}
