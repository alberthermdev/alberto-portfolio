"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLocale } from "@/shared/i18n";
import { LocaleSwitcher } from "@/presentation/components/ui/locale-switcher";
import { ThemeToggle } from "@/presentation/components/ui/theme-toggle";
import { cn } from "@/shared/utils/cn";
import { useActiveSection } from "@/presentation/hooks/useActiveSection";

export function Header() {
  const { t } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionIds = t.nav.map((l) => l.href.replace("#", ""));
  const activeId = useActiveSection(sectionIds);

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-50 bg-[var(--header-bg)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#" className="text-base sm:text-lg font-bold tracking-tight">
            <span className="bg-gradient-to-r from-neutral-100 to-neutral-400 bg-clip-text text-transparent">
              Alberto<span className="text-blue-500">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 md:flex">
            {t.nav.map((link) => {
              const isActive = activeId === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-sm transition-colors duration-200",
                    isActive
                      ? "text-neutral-100"
                      : "text-neutral-500 hover:text-neutral-300",
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-px left-2 right-2 h-0.5 rounded-full bg-blue-500"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-0.5">
            <LocaleSwitcher />
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex size-8 items-center justify-center rounded-md text-neutral-500 hover:text-neutral-300 md:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" as const }}
            className="fixed top-16 right-0 left-0 z-40 border-b border-[var(--header-border)] bg-[var(--header-bg)] backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {t.nav.map((link) => {
                const isActive = activeId === link.href.replace("#", "");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-md px-3 py-2.5 text-sm transition-colors",
                      isActive
                        ? "text-neutral-100 bg-neutral-800/50"
                        : "text-neutral-500 hover:text-neutral-300 hover:bg-neutral-800/30",
                    )}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
