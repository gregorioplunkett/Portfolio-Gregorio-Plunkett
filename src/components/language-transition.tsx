"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { Locale } from "@/data";

interface LanguageTransitionProps {
  targetLocale: Locale | null;
}

export function LanguageTransition({ targetLocale }: LanguageTransitionProps) {
  return (
    <AnimatePresence>
      {targetLocale && (
        <motion.div
          key="lang-curtain"
          aria-hidden="true"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.32, ease: [0.76, 0, 0.24, 1] }}
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-navy dark:bg-indigo"
        >
          {/* Decorative Coolors accent bands */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0.6 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-0 h-1.5 origin-left bg-gradient-to-r from-mint via-sage to-steel"
          />
          <motion.div
            initial={{ scaleX: 0, opacity: 0.6 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 bottom-0 h-1.5 origin-right bg-gradient-to-r from-steel via-sage to-mint"
          />

          {/* Soft ambient glow */}
          <div className="absolute h-80 w-80 rounded-full bg-mint/20 blur-3xl" />

          {/* Editorial language stamp */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.04 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-3 text-center"
          >
            <span className="rounded-full border border-mint/40 bg-mint/15 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.25em] text-mint">
              {targetLocale === "es" ? "EN → ES" : "ES → EN"}
            </span>
            <p className="text-5xl tracking-wide text-[#F6FBF5] sm:text-7xl">
              {targetLocale === "es" ? "Español" : "English"}
            </p>
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-sage to-transparent" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
