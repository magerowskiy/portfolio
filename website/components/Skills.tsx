"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Cloud, Code2, PenTool, Rocket, RotateCcw, Smartphone, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useStackGestures } from "./useStackGestures";
import type { SkillsT } from "@/lib/i18n";

interface SkillsProps {
  t: SkillsT;
}

const symbols = [Smartphone, Code2, Cloud, PenTool, Rocket, Users];
const accents = ["110, 168, 236", "201, 151, 98", "110, 185, 173", "196, 139, 165", "168, 184, 209", "177, 177, 133"];
const lengths = [0, 20, 8, 28, 12, 24];

export function Skills({ t }: SkillsProps) {
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const [flipped, setFlipped] = useState<number | null>(null);
  const gestures = useStackGestures(t.groups.length);

  useLayoutEffect(() => {
    const measure = () => {
      cards.current.forEach((card) => {
        if (!card) return;
        const contents = Array.from(card.querySelectorAll<HTMLElement>(".stack-face-content"));
        const height = Math.max(...contents.map((content) => content.offsetHeight));
        if (height > 0) card.style.setProperty("--card-height", `${height}px`);
      });
    };
    const observer = new ResizeObserver(measure);
    cards.current.forEach((card) => card?.querySelectorAll(".stack-face-content").forEach((content) => observer.observe(content)));
    measure();
    return () => observer.disconnect();
  }, [t]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") { setFlipped(null); return; }
    const current = cards.current.findIndex((card) => card === document.activeElement);
    const next = event.key === "ArrowRight" ? current + 1
      : event.key === "ArrowLeft" ? current - 1
      : event.key === "Home" ? 0
      : event.key === "End" ? t.groups.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    cards.current[Math.max(0, Math.min(t.groups.length - 1, next))]?.focus();
  };

  return (
    <section id="skills" className="py-10 md:py-12 relative overflow-hidden">
      <div>
        <div className="px-6 mb-8">
          <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-medium text-[#eef0f5] mb-3 tracking-[-0.02em]">{t.title}</h2>
          <p className="text-[#a3a9b8] text-sm">{t.interaction}</p>
          </div>
        </div>
        <div className="stack-wall" role="region" aria-label={t.title} onKeyDown={onKeyDown} onPointerDown={gestures.onPointerDown} onClickCapture={gestures.onClickCapture}>
          <div className="stack-rail" aria-hidden="true" />
          <div className="stack-viewport">
            <div className="stack-track">
              {t.groups.map((group, index) => {
                const Icon = symbols[index];
                const open = flipped === index;
                return (
                  <div
                    key={index}
                    className="stack-item"
                    style={{ "--stack-rgb": accents[index], "--hang": `${lengths[index]}px` } as CSSProperties}
                  >
                    <motion.div
                      className="stack-hanger"
                      data-stack-index={index}
                      style={{ rotateZ: gestures.swings[index].angle, rotateX: gestures.swings[index].tilt }}
                    >
                    <div className="stack-chain" aria-hidden="true">
                      {[0, 1, 2, 3, 4, 5].map((link) => <i key={link} />)}
                    </div>
                    <div className="stack-card">
                      <button
                        type="button"
                        ref={(node) => { cards.current[index] = node; }}
                        className="stack-flipper"
                        data-flipped={open}
                        aria-pressed={open}
                        aria-describedby={open ? `stack-description-${index}` : `stack-tech-${index}`}
                        aria-label={`${group.label}: ${open ? t.turnBack : t.flip}`}
                        onClick={() => setFlipped(open ? null : index)}
                      >
                        <span className="stack-face stack-front" aria-hidden={open}>
                          <span className="stack-face-content">
                          <span className="stack-pin" aria-hidden="true" />
                          <span className="stack-symbol"><Icon size={32} strokeWidth={1.3} /></span>
                          <span className="stack-title">{group.label}</span>
                          <span id={`stack-tech-${index}`} className="stack-tags">
                            {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                          </span>
                          <span className="stack-cue"><RotateCcw size={14} />{t.flip}</span>
                          </span>
                        </span>
                        <span className="stack-face stack-back" aria-hidden={!open}>
                          <span className="stack-face-content">
                          <span className="stack-pin" aria-hidden="true" />
                          <span className="stack-back-heading"><Icon size={20} strokeWidth={1.5} />{group.label}</span>
                          <span id={`stack-description-${index}`} className="stack-description">{group.description}</span>
                          <span className="stack-cue"><RotateCcw size={14} />{t.turnBack}</span>
                          </span>
                        </span>
                      </button>
                    </div>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
