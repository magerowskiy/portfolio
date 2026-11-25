"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "@/lib/projects";
import type { ShelfT } from "@/lib/i18n";
import { ProjectPreview } from "./ProjectPreview";

interface ProjectModalProps {
  project: Project | null;
  locale: "ua" | "en";
  t: ShelfT;
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectModal({ project, locale, t, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [project, onClose]);

  useEffect(() => {
    document.body.style.overflow = project ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="absolute inset-0 bg-[#07080d]/80 backdrop-blur-xl"
            onClick={onClose}
          />

          {/* Modal — zooms smoothly from niche */}
          <motion.div
            key={`modal-${project.id}`}
            layoutId={`card-container-${project.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="relative w-full max-w-md rounded-2xl overflow-hidden z-10 bg-[#11141c]/85 backdrop-blur-2xl border border-[#eef0f5]/[0.10]"
            style={{
              boxShadow:
                "0 24px 64px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(238, 240, 245, 0.1)",
            }}
          >
            {/* Soft studio light at top */}
            <div
              aria-hidden="true"
              className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-48 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 0%, rgba(238, 240, 245, 0.12) 0%, transparent 70%)",
              }}
            />

            <div className="p-6 relative">
              {/* Top row: index + category + close */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs text-[#7a8296]">
                  <span className="font-mono tabular-nums">{project.index}</span>
                  <span>·</span>
                  <span>{project.category[locale]}</span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.close}
                  className="w-8 h-8 rounded-lg bg-[#1a1e28]/80 hover:bg-[#232836] backdrop-blur-md flex items-center justify-center text-[#a3a9b8] hover:text-[#eef0f5] transition-colors duration-150 border border-[#eef0f5]/[0.08]"
                >
                  <X size={16} strokeWidth={1.5} />
                </button>
              </div>

              {/* Architectural preview */}
              <div className="mb-6">
                <ProjectPreview kind={project.preview} compact={false} />
              </div>

              <h2 className="text-[#eef0f5] text-2xl font-medium mb-2 tracking-[-0.015em]">
                {project.title}
              </h2>

              <p className="text-[#a3a9b8] text-sm leading-relaxed mb-6">
                {project.longDescription[locale]}
              </p>

              {/* Technologies — sentence case label */}
              <div className="mb-6">
                <p className="text-xs font-medium text-[#7a8296] mb-3">
                  {t.technologies}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 rounded-md border border-[#eef0f5]/[0.08] bg-[#1a1e28]/75 backdrop-blur-md text-[#a3a9b8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              {(project.link || project.appStore || project.playStore) && (
                <div className="flex gap-3">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2.5 px-4 rounded-lg text-sm font-medium bg-[#eef0f5] text-[#07080d] hover:bg-white transition-colors duration-150 active:scale-[0.98]"
                    >
                      {t.viewProject}
                    </a>
                  )}
                  {project.appStore && (
                    <a
                      href={project.appStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2.5 px-4 rounded-lg text-sm font-medium text-[#eef0f5] bg-[#1a1e28]/80 border border-[#eef0f5]/[0.08] hover:border-[#eef0f5]/20 transition-colors duration-150"
                    >
                      App Store
                    </a>
                  )}
                  {project.playStore && (
                    <a
                      href={project.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2.5 px-4 rounded-lg text-sm font-medium text-[#eef0f5] bg-[#1a1e28]/80 border border-[#eef0f5]/[0.08] hover:border-[#eef0f5]/20 transition-colors duration-150"
                    >
                      Google Play
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
