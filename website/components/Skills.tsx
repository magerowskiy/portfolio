"use client";

import { motion } from "framer-motion";
import type { SkillsT } from "@/lib/i18n";
import { GlowCard } from "./GlowCard";

interface SkillsProps {
  t: SkillsT;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const skillGroups = [
  {
    index: "01",
    label: "Mobile",
    skills: ["Flutter", "Dart", "SwiftUI", "Swift", "Xcode"],
  },
  {
    index: "02",
    label: "Backend",
    skills: ["Node.js", "JavaScript", "REST API", "WebSockets", "Docker"],
  },
  {
    index: "03",
    label: "Cloud & data",
    skills: ["Firebase", "Railway", "Web Hosting", "Agora", "100ms"],
  },
  {
    index: "04",
    label: "Design & delivery",
    skills: ["Figma", "Prototyping", "App Store", "Google Play", "GitHub"],
  },
];

export function Skills({ t }: SkillsProps) {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-medium text-[#eef0f5] mb-2 tracking-[-0.02em]">
            {t.title}
          </h2>
          <p className="text-[#7a8296] text-sm">{t.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: gi * 0.05, ease: EASE }}
            >
              <GlowCard className="h-full overflow-hidden" contentClassName="p-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-medium text-[#eef0f5]">
                    {group.label}
                  </p>
                  <span className="font-mono text-xs tabular-nums text-[#7a8296]">
                    {group.index}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs border border-[#eef0f5]/[0.08] bg-[#1a1e28]/70 backdrop-blur-md text-[#a3a9b8] hover:text-[#eef0f5] hover:border-[#eef0f5]/20 transition-colors duration-150 cursor-default select-none"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
