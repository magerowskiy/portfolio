"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { ProjectDetails } from "./ProjectDetails";
import type { Project } from "@/lib/projects";
import type { ShelfT } from "@/lib/i18n";
import { ArtCanvas, ART_PRESETS, hashString, type FolderFile } from "./GlassFolder";

export type ProjectSelection = {
  project: Project;
  file: FolderFile;
  origin: DOMRect;
  viewportWidth: number;
  viewportHeight: number;
};

interface ProjectModalProps {
  selection: ProjectSelection | null;
  locale: "ua" | "en";
  t: ShelfT;
  onClose: () => void;
  onExitComplete: () => void;
}

const EASE = [0.42, 0, 0.58, 1] as const;

export function ProjectModal({ selection, locale, t, onClose, onExitComplete }: ProjectModalProps) {
  const dialog = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const [readySelection, setReadySelection] = useState<ProjectSelection | null>(null);
  const [settledSelection, setSettledSelection] = useState<ProjectSelection | null>(null);
  const onSettled = useCallback(() => setSettledSelection(selection), [selection]);
  const reveal = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 480, height: 400 });
  useLayoutEffect(() => {
    const node = reveal.current;
    if (!selection || !node) return;
    const measure = () => setSize({ width: node.offsetWidth, height: node.offsetHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [selection]);

  useEffect(() => {
    if (!selection) return;
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab") return;
      const items = Array.from(dialog.current?.querySelectorAll<HTMLElement>('button, a[href], summary') ?? []);
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [selection, onClose]);

  useEffect(() => {
    if (selection && settledSelection === selection && document.activeElement === dialog.current) close.current?.focus({ preventScroll: true });
  }, [selection, settledSelection]);

  const file = selection?.file;
  const recipe = file?.art ? typeof file.art === "string" ? ART_PRESETS[file.art] : file.art : null;
  const colors = recipe?.colors ?? ["#292e31", "#738073", "#7eff28"];
  const theme = {
    "--project-color-a": colors[Math.min(1, colors.length - 1)],
    "--project-color-b": colors[Math.min(3, colors.length - 1)],
  } as CSSProperties;
  const origin = selection ? {
    x: selection.origin.left + selection.origin.width / 2 - selection.viewportWidth / 2,
    y: selection.origin.top + selection.origin.height / 2 - selection.viewportHeight / 2,
    scaleX: selection.origin.width / Math.min(size.width, selection.viewportWidth - 32),
    scaleY: selection.origin.height / size.height,
    rotate: 0,
  } : { x: 0, y: 0, scaleX: 1, scaleY: 1, rotate: 0 };

  return (
    <AnimatePresence onExitComplete={() => {
      onExitComplete();
      requestAnimationFrame(() => returnFocus.current?.focus({ preventScroll: true }));
    }}>
      {selection && (
        <motion.div
          key={selection.project.id + selection.file.name}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial="opening"
          animate="open"
          exit="closed"
        >
          <motion.div
            className="absolute inset-0 bg-[#07080d]/85 backdrop-blur-xl"
            variants={{
              opening: { opacity: 0 },
              open: { opacity: 1, transition: { duration: reduced ? 0.15 : 0.4, delay: reduced ? 0 : 0.2 } },
              closed: { opacity: 0, transition: { duration: reduced ? 0.15 : 0.7, delay: reduced ? 0 : 0.65 } },
            }}
            onClick={onClose}
          />
          <motion.div
            ref={reveal}
            className="project-reveal relative w-full z-10 max-w-[1040px]"
            style={theme}
            variants={{
              opening: reduced ? { opacity: 0 } : { ...origin, opacity: 1 },
              open: reduced ? { opacity: 1, transition: { duration: 0.15 } } : {
                x: [origin.x, 0, 0],
                y: [origin.y, 0, 0],
                scaleX: [origin.scaleX, 1, 1],
                scaleY: [origin.scaleY, 1, 1],
                rotate: 0, opacity: 1,
                transition: { duration: 1.3, times: [0, 0.5385, 1], ease: EASE },
              },
              closed: reduced ? { opacity: 0, transition: { duration: 0.15 } } : {
                x: [null, null, origin.x],
                y: [null, null, origin.y],
                scaleX: [null, null, origin.scaleX],
                scaleY: [null, null, origin.scaleY],
                rotate: 0, opacity: 1,
                transition: { duration: 1.35, times: [0, 0.4815, 1], ease: EASE },
              },
            }}
          >
            <div ref={dialog} role="dialog" aria-modal="true" aria-labelledby="project-detail-title" tabIndex={-1} className="outline-none">
              <motion.div
                className="project-reveal-flip"
                onAnimationComplete={(state) => { if (state === "open") setReadySelection(selection); }}
                variants={{
                  opening: { rotateY: reduced ? 180 : 0 },
                  open: { rotateY: 180, transition: { duration: reduced ? 0 : 0.6, delay: reduced ? 0 : 0.7, ease: EASE } },
                  closed: { rotateY: reduced ? 180 : 0, transition: { duration: reduced ? 0 : 0.65, ease: EASE } },
                }}
              >
                <div className="project-reveal-front" aria-hidden="true">
                  <div className="project-reveal-art">
                    {selection.file.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={selection.file.image} alt="" />
                    ) : selection.file.art ? (
                      <ArtCanvas art={selection.file.art} seed={hashString(selection.file.name) % 997} w={272} h={184} density={1.5} priority={0} />
                    ) : null}
                  </div>
                  <span>{selection.file.name}</span>
                </div>
                <div data-project={selection.project.id} data-site={selection.file.href} className={`project-reveal-back project-reveal-mednow ${selection.project.id === "shelter" ? "project-reveal-shelter" : ""}`}>
                  <ProjectDetails project={selection.project} locale={locale} active={readySelection === selection} selectedHref={selection.file.href} onSettled={onSettled} />
                </div>
              </motion.div>
              {settledSelection === selection && (
                <motion.div className="mednow-close" variants={{ closed: { opacity: 0, visibility: "hidden", transition: { duration: 0 } } }}>
                  <button ref={close} type="button" onClick={onClose} aria-label={t.close} className="shrink-0 w-9 h-9 rounded-lg border border-white/10 bg-[#11141c] flex items-center justify-center text-[#d6dce5] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white"><X size={16} /></button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
