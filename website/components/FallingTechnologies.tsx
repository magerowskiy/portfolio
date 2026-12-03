"use client";

import { useEffect, useRef } from "react";
import type { Body, Constraint } from "matter-js";

export const MEDNOW_TECHNOLOGIES = [
  "Flutter", "Dart", "Riverpod", "Provider", "Material", "Cupertino", "Swift Package Manager",
  "LiveKit Cloud", "livekit_client", "flutter_callkit_incoming", "FCM", "APNs",
  "Firebase Auth", "Google Sign-In", "Sign in with Apple", "local_auth",
  "record", "just_audio", "flutter_cache_manager", "pdf", "pdfrx", "archive", "XML",
  "table_calendar", "fl_chart", "camera", "sensors_plus", "flutter_svg", "cached_network_image",
  "intl", "flutter_localizations", "TypeScript", "Node.js 22", "Cloud Functions", "Firebase Admin",
  "Cloud Firestore", "Firebase Storage", "Firebase Hosting", "App Check", "Crashlytics",
  "Performance Monitoring", "Analytics", "LiveKit Server SDK", "LiqPay", "Checkbox", "Telegram Bot API",
  "APNs JWT", "axios", "flutter_test", "integration_test", "mocktail", "firebase_auth_mocks",
  "flutter_lints", "node --test", "@firebase/rules-unit-testing", "Firestore Rules", "Storage Rules",
  "ESLint", "Prettier", "typescript-eslint", "GitHub Actions", "Bash",
] as const;

const ACCENTS: Record<string, string> = {
  Flutter: "blue", Dart: "green", "Cloud Firestore": "orange", TypeScript: "blue",
  "LiveKit Cloud": "purple", LiqPay: "lime", "GitHub Actions": "purple", Riverpod: "green",
  "Firebase Auth": "amber", "Cloud Functions": "amber", "Firebase Storage": "amber",
  "Node.js 22": "teal", "Telegram Bot API": "teal", "APNs": "teal",
  "Checkbox": "green", "App Check": "teal", "Crashlytics": "orange",
  "flutter_test": "blue", "ESLint": "purple", "Prettier": "amber",
  "Firebase Hosting": "amber", "Provider": "teal", "FCM": "orange",
  "fl_chart": "blue", "pdf": "purple", "mocktail": "green",
};
const STEP = 1000 / 120;

export function FallingTechnologies({ locale, active, technologies = MEDNOW_TECHNOLOGIES, projectTitle = "MedNow", onSettled }: { locale: "ua" | "en"; active: boolean; technologies?: readonly string[]; projectTitle?: string; onSettled?: () => void }) {
  const zoneRef = useRef<HTMLDivElement>(null);
  const ua = locale === "ua";

  useEffect(() => {
    const zone = zoneRef.current;
    if (!zone || !active) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose = () => {};
    let cancelled = false;
    let width = zone.clientWidth;
    let generation = 0;
    let reported = false;
    const settled = () => {
      if (reported || cancelled) return;
      reported = true;
      onSettled?.();
    };

    async function start() {
      const run = ++generation;
      dispose();
      dispose = () => {};
      if (!zone || cancelled) return;
      if (!width || motion.matches) { settled(); return; }
      const currentWidth = width;
      const physics = await import("matter-js").catch(() => null);
      if (cancelled || run !== generation || currentWidth !== width || motion.matches) return;
      if (!physics) { settled(); return; }
      const { Engine, Bodies, Body, Composite, Constraint, Sleeping } = physics.default ?? physics;
      const elements = Array.from(zone.querySelectorAll<HTMLSpanElement>(".falling-tech-badge"));
      const area = elements.reduce((sum, el) => sum + (el.offsetWidth + 12) * (el.offsetHeight + 12), 0);
      const height = Math.round(Math.max(280, Math.ceil(area / width * 1.3) + 64) * 2 / 3);
      zone.style.height = `${height}px`;
      zone.dataset.physics = "true";
      const engine = Engine.create({ enableSleeping: true, positionIterations: 12, velocityIterations: 8 });
      engine.gravity.y = 2.1;
      Composite.add(engine.world, [
        Bodies.rectangle(width / 2, height + 50, width + 200, 100, { isStatic: true }),
        Bodies.rectangle(-50, height / 2 - 500, 100, height + 1600, { isStatic: true }),
        Bodies.rectangle(width + 50, height / 2 - 500, 100, height + 1600, { isStatic: true }),
      ]);
      const bodies = elements.map((el, i) => {
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const body = Bodies.rectangle(w / 2 + 4 + Math.random() * Math.max(0, width - w - 8), -60 - i * (h + 16), w, h, {
          chamfer: { radius: 10 }, restitution: 0.04, friction: 0.9, frictionStatic: 1.4, frictionAir: 0.012, sleepThreshold: 40,
        });
        Body.setAngle(body, (Math.random() - 0.5) * 0.7);
        return { body, el, w, h };
      });
      Composite.add(engine.world, bodies.map(({ body }) => body));
      let raf = 0;
      let last = 0;
      let accumulated = 0;
      let running = false;
      let drag: Constraint | null = null;
      let held: Body | null = null;
      const render = () => bodies.forEach(({ body, el, w, h }) => {
        el.style.transform = `translate(${body.position.x - w / 2}px, ${body.position.y - h / 2}px) rotate(${body.angle}rad)`;
      });
      const tick = (time: number) => {
        accumulated += last ? Math.min(50, time - last) : STEP;
        last = time;
        while (accumulated >= STEP) { Engine.update(engine, STEP); accumulated -= STEP; }
        render();
        if (!drag && bodies.every(({ body }) => body.isSleeping)) { running = false; last = 0; settled(); return; }
        raf = requestAnimationFrame(tick);
      };
      const wake = () => {
        if (running) return;
        running = true;
        last = 0;
        accumulated = 0;
        raf = requestAnimationFrame(tick);
      };
      const local = (event: PointerEvent) => {
        const rect = zone.getBoundingClientRect();
        return { x: (event.clientX - rect.left) * width / rect.width, y: (event.clientY - rect.top) * height / rect.height };
      };
      const end = () => {
        if (!drag) return;
        Composite.remove(engine.world, drag);
        drag = null;
        held = null;
        delete zone.dataset.dragging;
        bodies.forEach(({ body }) => Sleeping.set(body, false));
        wake();
      };
      const down = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        if (drag || (event.pointerType === "mouse" && event.button !== 0)) return;
        const target = event.target instanceof Element ? event.target.closest(".falling-tech-badge") : null;
        const item = bodies.find(({ el }) => el === target);
        if (!item) return;
        event.preventDefault();
        const point = local(event);
        const dx = point.x - item.body.position.x;
        const dy = point.y - item.body.position.y;
        const angle = -item.body.angle;
        drag = Constraint.create({ pointA: point, bodyB: item.body, pointB: { x: dx * Math.cos(angle) - dy * Math.sin(angle), y: dx * Math.sin(angle) + dy * Math.cos(angle) }, stiffness: 0.12, damping: 0.08, length: 0 });
        held = item.body;
        Composite.add(engine.world, drag);
        zone.setPointerCapture(event.pointerId);
        zone.dataset.dragging = "true";
        Sleeping.set(held, false);
        wake();
      };
      const move = (event: PointerEvent) => {
        if (!drag || !held) return;
        drag.pointA = local(event);
        Sleeping.set(held, false);
      };
      zone.addEventListener("pointerdown", down);
      zone.addEventListener("pointermove", move);
      zone.addEventListener("pointerup", end);
      zone.addEventListener("pointercancel", end);
      zone.addEventListener("lostpointercapture", end);
      render();
      wake();
      dispose = () => {
        cancelAnimationFrame(raf);
        zone.removeEventListener("pointerdown", down);
        zone.removeEventListener("pointermove", move);
        zone.removeEventListener("pointerup", end);
        zone.removeEventListener("pointercancel", end);
        zone.removeEventListener("lostpointercapture", end);
        delete zone.dataset.physics;
        delete zone.dataset.dragging;
        zone.style.removeProperty("height");
        elements.forEach(el => el.style.removeProperty("transform"));
        Composite.clear(engine.world, false);
        Engine.clear(engine);
      };
    }
    const restart = () => { void start(); };
    const resize = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.width);
      if (next === width) return;
      width = next;
      restart();
    });
    resize.observe(zone);
    restart();
    motion.addEventListener("change", restart);
    return () => { cancelled = true; resize.disconnect(); motion.removeEventListener("change", restart); dispose(); };
  }, [active, technologies, onSettled]);

  return (
    <div className="falling-tech">
      <div ref={zoneRef} className="falling-tech-zone" role="list" aria-label={ua ? `Повний перелік технологій ${projectTitle}` : `Full ${projectTitle} technology stack`}>
        {technologies.map(label => <span key={label} role="listitem" className="falling-tech-badge" data-tone={ACCENTS[label]}>{label}</span>)}
      </div>

    </div>
  );
}
