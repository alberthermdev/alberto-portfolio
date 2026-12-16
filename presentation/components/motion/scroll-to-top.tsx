"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { ArrowUp } from "lucide-react";
import { useLocale } from "@/shared/i18n";

/** Floating "back to top" button that appears after the first screen. */
export function ScrollToTop() {
  const { locale } = useLocale();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setVisible(y > 600));
  const label = locale === "es" ? "Volver arriba" : "Back to top";

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label={label}
          title={label}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, scale: 0.6, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 16 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
          className="fixed right-5 bottom-5 z-40 flex size-11 items-center justify-center rounded-xl bg-ink text-on-ink shadow-[0_8px_24px_-8px_rgb(17_17_17/0.35)] md:right-8 md:bottom-8"
        >
          <ArrowUp size={18} aria-hidden />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
