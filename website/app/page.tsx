"use client";

import { useState } from "react";
import { messages } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Shelf } from "@/components/Shelf";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { CursorBackdrop } from "@/components/GlowCard";
import { CookieBanner } from "@/components/CookieBanner";

export default function Home() {
  const [locale, setLocale] = useState<Locale>("ua");
  const t = messages[locale];

  return (
    <main className="relative bg-[#07080d] min-h-screen">
      <CursorBackdrop />
      <div className="relative z-10">
        <Navbar
          locale={locale}
          t={t.nav}
          onLocaleToggle={() => setLocale((l) => (l === "ua" ? "en" : "ua"))}
        />
        <Shelf locale={locale} hero={t.hero} t={t.shelf} />
        <About t={t.about} />
        <Skills t={t.skills} />
        <Contact t={t.contact} />
      </div>
      <CookieBanner t={t.cookies} />
    </main>
  );
}
