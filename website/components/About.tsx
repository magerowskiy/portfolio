"use client";

import { motion } from "framer-motion";
import type { AboutT } from "@/lib/i18n";
import { ProblemCrowd } from "./ProblemCrowd";

interface AboutProps {
  t: AboutT;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function About({ t }: AboutProps) {

  return (
    <section id="about" className="py-10 md:py-12 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 items-center">
          {/* Story and crowd sit side by side on wide screens. */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: EASE }}
            className="max-w-3xl"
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

          <ProblemCrowd t={t} />
        </div>
      </div>
    </section>
  );
}
