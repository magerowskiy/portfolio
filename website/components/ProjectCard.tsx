"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { GlowCard } from "./GlowCard";
import { ProjectPreview } from "./ProjectPreview";

interface ProjectCardProps {
  project: Project;
  locale: "ua" | "en";
  exploreLabel: string;
  onSelect: (project: Project) => void;
  index: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectCard({
  project,
  locale,
  exploreLabel,
  onSelect,
  index,
}: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layoutId={`card-container-${project.id}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.05,
        duration: 0.4,
        ease: EASE,
      }}
      className="relative cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onSelect(project)}
    >
      {/* Smoked frosted glass shelf ledge */}
      <div
        aria-hidden="true"
        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[104%] h-1.5 rounded-sm backdrop-blur-md border border-[#eef0f5]/[0.08]"
        style={{
          background:
            "linear-gradient(180deg, rgba(238,240,245,0.12) 0%, rgba(238,240,245,0.02) 100%)",
          boxShadow: "0 8px 20px rgba(0, 0, 0, 0.5)",
        }}
      />

      {/* Focused studio light cone from above */}
      <div
        aria-hidden="true"
        className={`absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-32 pointer-events-none transition-opacity duration-200 ${
          hovered ? "opacity-100" : "opacity-45"
        }`}
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(238, 240, 245, 0.14) 0%, transparent 70%)",
        }}
      />

      {/* Niche card body */}
      <motion.div
        animate={{ y: hovered ? -4 : 0 }}
        transition={{ duration: 0.18, ease: EASE }}
        className="rounded-2xl"
      >
        <GlowCard className="overflow-hidden" contentClassName="p-6">
          {/* Index & category meta */}
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-xs tabular-nums text-[#7a8296]">
              {project.index}
            </span>
            <span className="text-xs text-[#7a8296]">
              {project.category[locale]}
            </span>
          </div>

          {/* Architectural product preview */}
          <div className="mb-4">
            <ProjectPreview kind={project.preview} compact />
          </div>

          <h3 className="text-[#eef0f5] font-medium text-base mb-1.5 leading-snug">
            {project.title}
          </h3>

          <p className="text-[#a3a9b8] text-sm leading-relaxed mb-4">
            {project.description[locale]}
          </p>

          {/* Quiet tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-xs px-2 py-0.5 rounded-md border border-[#eef0f5]/[0.08] bg-[#1a1e28]/70 backdrop-blur-md text-[#a3a9b8]"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="text-xs px-2 py-0.5 font-mono tabular-nums text-[#7a8296]">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>

          {/* Hover inspect cue */}
          <div
            className={`flex items-center gap-1.5 text-xs font-medium text-[#60a5fa] transition-opacity duration-150 ${
              hovered ? "opacity-100" : "opacity-60"
            }`}
          >
            <span>{exploreLabel}</span>
            <ArrowRight
              size={14}
              strokeWidth={1.5}
              className={`transition-transform duration-150 ${
                hovered ? "translate-x-0.5" : "translate-x-0"
              }`}
            />
          </div>
        </GlowCard>
      </motion.div>
    </motion.div>
  );
}
