"use client";

import { motion } from "framer-motion";
import { FolderGit2, Mail, Send } from "lucide-react";
import type { ContactT } from "@/lib/i18n";
import { GlowCard } from "./GlowCard";

interface ContactProps {
  t: ContactT;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Contact({ t }: ContactProps) {
  const links = [
    {
      label: t.email,
      href: "mailto:alex24062000@gmail.com",
      Icon: Mail,
      primary: true,
    },
    {
      label: t.github,
      href: "https://github.com/magerowskiy",
      Icon: FolderGit2,
      primary: false,
    },
    {
      label: t.telegram,
      href: "https://t.me/magerowskiy",
      Icon: Send,
      primary: false,
    },
  ];

  return (
    <section id="contact" className="py-10 md:py-12 px-6 relative overflow-hidden">
      <div className="max-w-2xl mx-auto text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <h2 className="text-3xl md:text-4xl font-medium text-[#eef0f5] mb-3 tracking-[-0.02em]">
            {t.title}
          </h2>
          <p className="text-[#a3a9b8] text-base mb-6">{t.subtitle}</p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {links.map(({ label, href, Icon, primary }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: EASE }}
                className="block rounded-2xl"
              >
                <GlowCard contentClassName="px-5 py-3.5">
                  <span
                    className={`flex items-center justify-center gap-2.5 text-sm font-medium ${
                      primary ? "text-[#eef0f5]" : "text-[#a3a9b8]"
                    }`}
                  >
                    <Icon
                      size={16}
                      strokeWidth={1.5}
                      className={primary ? "text-[#60a5fa]" : "text-[#7a8296]"}
                    />
                    <span>{label}</span>
                  </span>
                </GlowCard>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <p className="text-center text-[#7a8296] text-xs mt-20">
        © 2026 Oleksandr · magerowskiy
      </p>
    </section>
  );
}
