"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import type { CookiesT } from "@/lib/i18n";
import { palette } from "@/lib/palette";
import { GlowCard } from "./GlowCard";

interface CookieBannerProps {
  t: CookiesT;
}

const STORAGE_KEY = "portfolio_cookie_consent";
const EASE = [0.22, 1, 0.36, 1] as const;

export function CookieBanner({ t }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 600);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }, []);

  const handleChoice = (choice: "accepted" | "essential") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.24, ease: EASE }}
          aria-label={t.title}
          className="group fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 sm:max-w-sm z-40"
        >
          <GlowCard
            rgb={palette.accent.amber.rgb}
            className="shadow-[0_16px_40px_rgba(0,0,0,0.5)]"
            contentClassName="p-4"
          >
            <div className="flex items-start gap-3 mb-4">
              <span className="w-8 h-8 rounded-lg border border-ink/[0.08] bg-raised/80 group-hover:border-amber-accent/40 flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-150">
                <ShieldCheck
                  size={16}
                  strokeWidth={1.5}
                  className="text-ink-secondary group-hover:text-amber-accent transition-colors duration-150"
                />
              </span>
              <div>
                <p className="text-xs font-medium text-ink mb-1">{t.title}</p>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  {t.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleChoice("accepted")}
                className="flex-1 py-2 px-3 rounded-lg text-xs font-medium text-canvas bg-ink hover:bg-amber-accent transition-colors duration-150 active:scale-[0.98]"
              >
                {t.accept}
              </button>
              <button
                type="button"
                onClick={() => handleChoice("essential")}
                className="flex-1 py-2 px-3 rounded-lg text-xs font-medium text-ink-secondary hover:text-amber-accent bg-raised/80 border border-ink/[0.08] hover:border-amber-accent/40 transition-colors duration-150 active:scale-[0.98]"
              >
                {t.decline}
              </button>
            </div>
          </GlowCard>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
