"use client";

import { motion } from "framer-motion";
import { Layers, Smartphone, Users } from "lucide-react";
import type { AboutT } from "@/lib/i18n";
import { GlowCard } from "./GlowCard";

interface AboutProps {
  t: AboutT;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function About({ t }: AboutProps) {
  const highlights = [
    { label: t.h1, Icon: Smartphone },
    { label: t.h2, Icon: Layers },
    { label: t.h3, Icon: Users },
  ];

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: story */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <h2 className="text-3xl md:text-4xl font-medium text-[#eef0f5] mb-6 leading-tight tracking-[-0.02em]">
              {t.title}
            </h2>
            <div className="space-y-4">
              {[t.p1, t.p2, t.p3].map((para, i) => (
                <p key={i} className="text-[#a3a9b8] text-base leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </motion.div>

          {/* Right: highlights */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE }}
            className="space-y-4"
          >
            {highlights.map(({ label, Icon }, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.16, ease: EASE }}
              >
                <GlowCard contentClassName="p-5">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg border border-[#eef0f5]/[0.08] bg-[#1a1e28]/80 flex items-center justify-center shrink-0">
                      <Icon
                        size={16}
                        strokeWidth={1.5}
                        className="text-[#a3a9b8]"
                      />
                    </span>
                    <p className="text-[#eef0f5] text-sm font-medium">{label}</p>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
