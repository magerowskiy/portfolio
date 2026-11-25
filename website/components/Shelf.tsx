"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { projects } from "@/lib/projects";
import type { Project } from "@/lib/projects";
import type { HeroT, ShelfT } from "@/lib/i18n";

interface ShelfProps {
  locale: "ua" | "en";
  hero: HeroT;
  t: ShelfT;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Shelf({ locale, hero, t }: ShelfProps) {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      className="min-h-screen flex flex-col justify-center pt-24 pb-16 px-6 relative overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto relative">
        {/* Hero text in Block 1 */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="text-[#7a8296] text-sm font-normal mb-3"
          >
            {hero.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: EASE }}
            className="text-4xl md:text-6xl font-medium text-[#eef0f5] mb-4 leading-[1.06] tracking-[-0.025em]"
            style={{ whiteSpace: "pre-line" }}
          >
            {hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: EASE }}
            className="text-[#a3a9b8] text-base md:text-lg leading-relaxed max-w-xl mx-auto"
          >
            {hero.subtitle}
          </motion.p>
        </div>

        {/* Shelf rows — 2 rows of 3 */}
        <div className="space-y-12">
          {/* Row 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-2">
            {projects.slice(0, 3).map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                locale={locale}
                exploreLabel={t.explore}
                onSelect={setSelected}
                index={i}
              />
            ))}
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-2">
            {projects.slice(3, 6).map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                locale={locale}
                exploreLabel={t.explore}
                onSelect={setSelected}
                index={i + 3}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      <ProjectModal
        project={selected}
        locale={locale}
        t={t}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
