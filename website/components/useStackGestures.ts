"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent as ReactPointerEvent } from "react";
import { animate, motionValue, useReducedMotion, type AnimationPlaybackControls } from "framer-motion";
import { crossesCard, swingAngles, type Point } from "@/lib/stack-gestures";

function pendulum() {
  const angle = motionValue(0);
  const tilt = motionValue(0);
  let animations: AnimationPlaybackControls[] = [];
  const stop = () => animations.forEach((animation) => animation.stop());
  return {
    angle, tilt, stop,
    pull(dx: number, dy: number, baseAngle = 0, baseTilt = 0) {
      stop();
      const next = swingAngles(dx, dy);
      angle.set(Math.max(-20, Math.min(20, baseAngle + next.angle)));
      tilt.set(Math.max(-10, Math.min(10, baseTilt + next.tilt)));
    },
    release(vx: number, vy: number, reduced: boolean) {
      stop();
      const settle = reduced ? { duration: 0.12 } : { type: "spring" as const, stiffness: 100, damping: 18, mass: 1 };
      animations = [
        animate(angle, 0, { ...settle, velocity: reduced ? 0 : Math.max(-60, Math.min(60, vx / 14)) }),
        animate(tilt, 0, { ...settle, velocity: reduced ? 0 : Math.max(-24, Math.min(24, -vy / 24)) }),
      ];
    },
    nudge(vx: number, vy: number, reduced: boolean) {
      stop();
      // Apply momentum without jumping to a new angle between pointer events.
      this.release(vx * 0.6, vy * 0.6, reduced);
    },
  };
}

type Drag = {
  pointer: number;
  touch: boolean;
  origin: number;
  start: Point;
  last: Point;
  time: number;
  vx: number;
  vy: number;
  moved: boolean;
  target: HTMLElement;
  rects: DOMRect[];
  held: Map<number, { point: Point; angle: number; tilt: number }>;
};

export function useStackGestures(count: number) {
  const [swings] = useState(() => Array.from({ length: count }, pendulum));
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const finish = () => {
      const current = drag.current;
      if (!current) return;
      const stopped = performance.now() - current.time > 80;
      current.held.forEach((_, index) => swings[index].release(stopped ? 0 : current.vx, stopped ? 0 : current.vy, !!reduced));
      suppressClick.current = current.moved;
      drag.current = null;
      if (current.target.hasPointerCapture(current.pointer)) current.target.releasePointerCapture(current.pointer);
    };
    const move = (event: PointerEvent) => {
      const current = drag.current;
      if (!current || event.pointerId !== current.pointer) return;
      if (event.pointerType === "mouse" && event.buttons !== 1) { finish(); return; }
      const point = { x: event.clientX, y: event.clientY };
      const elapsed = Math.max(8, event.timeStamp - current.time) / 1000;
      current.vx = current.vx * 0.7 + ((point.x - current.last.x) / elapsed) * 0.3;
      current.vy = current.vy * 0.7 + ((point.y - current.last.y) / elapsed) * 0.3;
      if (!current.moved && Math.hypot(point.x - current.start.x, point.y - current.start.y) < 6) return;
      if (!current.moved) {
        current.moved = true;
        current.target.setPointerCapture(current.pointer);
      }
      current.rects.forEach((rect, index) => {
        const inside = point.x >= rect.left && point.x <= rect.right && point.y >= rect.top && point.y <= rect.bottom;
        const hold = current.touch ? index === current.origin : inside;
        if (hold) {
          if (!current.held.has(index)) current.held.set(index, {
            point: index === current.origin ? current.start : current.last,
            angle: swings[index].angle.get(), tilt: swings[index].tilt.get(),
          });
          const anchor = current.held.get(index)!;
          swings[index].pull(point.x - anchor.point.x, point.y - anchor.point.y, anchor.angle, anchor.tilt);
        } else if (current.held.has(index)) {
          current.held.delete(index);
          swings[index].release(current.vx, current.vy, !!reduced);
        } else if (!current.touch && crossesCard(current.last, point, rect)) {
          swings[index].nudge(current.vx, current.vy, !!reduced);
        }
      });
      current.last = point;
      current.time = event.timeStamp;
    };
    const end = (event: PointerEvent) => { if (event.pointerId === drag.current?.pointer) finish(); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    window.addEventListener("blur", finish);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      window.removeEventListener("blur", finish);
      finish();
      swings.forEach((swing) => swing.stop());
    };
  }, [swings, reduced]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-stack-index]") : null;
    suppressClick.current = false;
    const nodes = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("[data-stack-index]"));
    const point = { x: event.clientX, y: event.clientY };
    drag.current = {
      pointer: event.pointerId, touch: event.pointerType !== "mouse",
      origin: target ? Number(target.dataset.stackIndex) : -1,
      start: point, last: point, time: event.timeStamp,
      vx: 0, vy: 0, moved: false, target: event.currentTarget,
      rects: nodes.map((node) => node.getBoundingClientRect()), held: new Map(),
    };
  };
  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (suppressClick.current && event.detail !== 0) {
      event.preventDefault(); event.stopPropagation();
    }
    suppressClick.current = false;
  };
  return { swings, onPointerDown, onClickCapture };
}
