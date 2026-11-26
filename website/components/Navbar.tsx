"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import type { NavT } from "@/lib/i18n";

interface NavbarProps {
  locale: "ua" | "en";
  t: NavT;
  onLocaleToggle: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar({ locale, t, onLocaleToggle }: NavbarProps) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest < 40) {
      setHidden(false);
    } else if (latest > previous && latest > 80) {
      setHidden(true);
    } else if (latest < previous - 4) {
      setHidden(false);
    }
  });

  const links = [
    { label: t.projects, href: "#projects" },
    { label: t.about, href: "#about" },
    { label: t.skills, href: "#skills" },
    { label: t.contact, href: "#contact" },
  ];

  return (
    <motion.header
      initial={false}
      animate={{
        y: hidden ? -84 : 0,
        opacity: hidden ? 0 : 1,
      }}
      transition={{ duration: 0.24, ease: EASE }}
      className="fixed top-3 left-0 right-0 z-30 px-4 pointer-events-none"
    >
      <div
        className="pointer-events-auto max-w-6xl mx-auto px-5 h-14 rounded-2xl flex items-center justify-between border border-[#eef0f5]/[0.08] bg-[#11141c]/70 backdrop-blur-2xl"
        style={{
          boxShadow:
            "0 8px 28px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(238, 240, 245, 0.08)",
        }}
      >
        {/* Wordmark */}
        <a
          href="#"
          className="text-[#eef0f5] font-medium text-sm tracking-tight hover:text-white transition-colors duration-150"
        >
          <span className="text-[#7a8296]">@</span>magerowskiy
        </a>

        {/* Navigation links */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[#a3a9b8] hover:text-[#eef0f5] text-sm transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Locale toggle */}
        <button
          type="button"
          onClick={onLocaleToggle}
          className="text-xs font-mono font-medium px-3 py-1.5 rounded-lg border border-[#eef0f5]/[0.08] bg-[#1a1e28]/80 backdrop-blur-md text-[#a3a9b8] hover:text-[#eef0f5] hover:border-[#eef0f5]/20 transition-colors duration-150 active:scale-[0.98]"
        >
          {locale === "ua" ? "EN" : "UA"}
        </button>
      </div>
    </motion.header>
  );
}
