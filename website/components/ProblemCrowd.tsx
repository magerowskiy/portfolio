"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import type { AboutT } from "@/lib/i18n";
import { withBasePath } from "@/lib/asset-path";
import { advancePerson, createCrowd, findThinker } from "@/lib/problem-crowd";

const PEOPLE = Array.from({ length: 42 }, (_, index) => index);

export function ProblemCrowd({ t }: { t: AboutT }) {
  const root = useRef<HTMLDivElement>(null);
  const actors = useRef<(HTMLDivElement | null)[]>([]);
  const thought = useRef<HTMLDivElement>(null);
  const visible = useInView(root, { amount: 0.15 });
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [problem, setProblem] = useState<string>(t.problems[0]);
  const running = useRef(false);
  const people = useRef(createCrowd(PEOPLE.length));
  const time = useRef(0);

  useEffect(() => {
    running.current = visible && !paused && !reducedMotion;
  }, [visible, paused, reducedMotion]);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    let width = element.clientWidth;
    people.current.forEach((person) => { person.thinkingUntil = 0; });
    let nextThought = time.current + 0.8;
    let thoughtIndex = 0;
    let selection = 0;
    let frame = 0;
    let previous = 0;
    const nodes = actors.current.map((actor) => ({
      actor,
      image: actor?.querySelector("img"),
    }));
    const resize = new ResizeObserver(([entry]) => { width = entry.contentRect.width; });
    resize.observe(element);

    const draw = () => {
      const compact = width < 600;
      const count = width < 380 ? 32 : PEOPLE.length;
      let activeThought = false;
      people.current.forEach((person, index) => {
        const { actor, image } = nodes[index];
        if (!actor || !image) return;
        actor.hidden = index >= count;
        if (actor.hidden) return;
        const size = (compact ? 138 : 150) + person.depth * 28;
        const thinking = person.thinkingUntil > time.current;
        const bob = Math.sin(time.current * (7 + person.speed * 0.03) + person.phase);
        actor.style.width = `${size}px`;
        actor.style.top = `${140 + person.depth * 100}px`;
        actor.style.zIndex = thinking ? "100" : String(Math.round(person.depth * 50));
        actor.style.transform = `translate3d(${person.x * width - size / 2}px, ${-Math.abs(bob) * 5 * person.pace}px, 0)`;
        actor.dataset.thinking = String(thinking);
        image.style.transform = `scaleX(${person.direction}) rotate(${bob * person.pace * 0.8}deg)`;
        image.style.setProperty("--person-brightness", String(0.55 + person.depth * 0.35));
        image.style.setProperty("--person-blur", `${(1 - person.depth) * 1.8}px`);
        if (thinking && thought.current) {
          activeThought = true;
          const x = Math.max(120, Math.min(width - 120, person.x * width));
          const y = 140 + person.depth * 100 - Math.abs(bob) * 5 * person.pace;
          thought.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        }
      });
      if (thought.current) thought.current.dataset.thinking = String(activeThought);
    };

    const think = () => {
      const crowd = people.current.slice(0, width < 380 ? 32 : PEOPLE.length);
      const index = findThinker(crowd, width, time.current, selection);
      if (index < 0) return false;
      setProblem(t.problems[thoughtIndex++ % t.problems.length]);
      crowd[index].thinkingUntil = time.current + 3.8;
      selection = index + 1;
      return true;
    };

    // Show the first thought immediately, including in the reduced-motion still scene.
    if (think()) nextThought = time.current + 4.6;
    draw();
    const tick = (timestamp: number) => {
      const dt = previous ? Math.min((timestamp - previous) / 1000, 0.05) : 0;
      previous = timestamp;
      if (running.current && !document.hidden) {
        time.current += dt;
        people.current.forEach((person) => advancePerson(person, width, dt, time.current));
        if (time.current >= nextThought) {
          const started = think();
          nextThought = time.current + (started ? 4.6 : 0.25);
        }
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); };
  }, [t.problems, reducedMotion]);

  return (
    <div ref={root} className="problem-crowd">
      <ul className="sr-only">
        {t.problems.map((problem) => <li key={problem}>{problem}</li>)}
      </ul>
      <div className="problem-crowd-scene" aria-hidden="true">
        <div className="problem-crowd-light" />
        {PEOPLE.map((person) => (
          <div
            key={person}
            ref={(node) => { actors.current[person] = node; }}
            className="problem-walker"
          >
            {/* Open Peeps (CC0), from the supplied crowd reference. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={withBasePath(`/people/person-${(person % 20) + 1}.svg`)} alt="" width={240} height={324} />
          </div>
        ))}
        <div className="problem-crowd-fade" />
      </div>
      <div ref={thought} className="problem-thought" aria-hidden="true">
        <div className="problem-bubble">{problem}</div>
      </div>
      {!reducedMotion && (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? t.playPeople : t.pausePeople}
          aria-pressed={paused}
          className="absolute bottom-3 right-3 z-[110] rounded-lg border border-white/10 bg-[#11141c]/80 p-2 text-[#a3a9b8] hover:text-[#eef0f5] focus-visible:outline-2 focus-visible:outline-[#60a5fa]"
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      )}
    </div>
  );
}
