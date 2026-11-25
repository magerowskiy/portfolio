"use client";

import { useEffect, useState } from "react";
import type { MouseEvent, ReactNode, TouchEvent } from "react";
import { palette } from "@/lib/palette";

export const GRID_IMAGE =
  "linear-gradient(rgba(238,240,245,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(238,240,245,0.06) 1px, transparent 1px)";

/** Shared pointer-tracking state for cursor-following spotlight and grid masks. */
export function useCursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const moveTo = (clientX: number, clientY: number, el: HTMLElement) => {
    const rect = el.getBoundingClientRect();
    setPos({ x: clientX - rect.left, y: clientY - rect.top });
  };

  const handlers = {
    onMouseMove: (e: MouseEvent<HTMLElement>) =>
      moveTo(e.clientX, e.clientY, e.currentTarget),
    onMouseEnter: () => setActive(true),
    onMouseLeave: () => setActive(false),
    onTouchStart: (e: TouchEvent<HTMLElement>) => {
      const touch = e.touches[0];
      if (touch) {
        moveTo(touch.clientX, touch.clientY, e.currentTarget);
        setActive(true);
      }
    },
    onTouchMove: (e: TouchEvent<HTMLElement>) => {
      const touch = e.touches[0];
      if (touch) {
        moveTo(touch.clientX, touch.clientY, e.currentTarget);
        setActive(true);
      }
    },
    onTouchEnd: () => setActive(false),
  };

  return { pos, active, setActive, handlers };
}

interface GlowCardProps {
  rgb?: string;
  className?: string;
  contentClassName?: string;
  children: ReactNode;
}

/**
 * Frosted glass card shell with a cursor-following hairline highlight,
 * subtle studio spotlight, and a 24px grid masked around the pointer.
 * Marks itself with `data-glow-card` so the page backdrop steps back when hovered.
 */
export function GlowCard({
  rgb = palette.accent.cobalt.rgb,
  className = "",
  contentClassName = "p-6",
  children,
}: GlowCardProps) {
  const { pos, active, setActive, handlers } = useCursorGlow();
  const gridMask = `radial-gradient(200px circle at ${pos.x}px ${pos.y}px, black, transparent 75%)`;

  return (
    <div
      data-glow-card="true"
      {...handlers}
      onFocus={() => setActive(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setActive(false);
        }
      }}
      className={`relative rounded-2xl ${className}`}
    >
      {/* Quiet hairline base */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl bg-ink/[0.08]"
      />

      {/* Cursor-following border highlight */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 rounded-2xl transition-opacity duration-200 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: `radial-gradient(220px circle at ${pos.x}px ${pos.y}px, rgba(${rgb}, 0.5), transparent 70%)`,
        }}
      />

      {/* Frosted dark-ink glass face */}
      <div
        aria-hidden="true"
        className="absolute inset-px overflow-hidden rounded-[15px] bg-card/70 backdrop-blur-xl"
        style={{
          boxShadow: `inset 0 1px 0 ${palette.border.topHighlight}`,
        }}
      >
        <div
          className={`absolute inset-0 transition-opacity duration-200 ${
            active ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background: `radial-gradient(320px circle at ${pos.x}px ${pos.y}px, rgba(${rgb}, 0.09), transparent 65%)`,
          }}
        />
        <div
          className={`absolute inset-0 transition-opacity duration-200 ${
            active ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: GRID_IMAGE,
            backgroundSize: "24px 24px",
            maskImage: gridMask,
            WebkitMaskImage: gridMask,
          }}
        />
      </div>

      {/* Card content */}
      <div className={`relative z-10 flex h-full flex-col ${contentClassName}`}>
        {children}
      </div>
    </div>
  );
}

/**
 * Full-viewport studio backdrop tracking the pointer across open background space.
 * Automatically fades out when the cursor enters any `[data-glow-card]` element so
 * the hover glow renders exclusively on the active element.
 */
export function CursorBackdrop() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const isOverGlowCard = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest("[data-glow-card]"));

    const onPointerMove = (e: PointerEvent) => {
      if (isOverGlowCard(e.target)) {
        setActive(false);
        return;
      }
      setPos({ x: e.clientX, y: e.clientY });
      setActive(true);
    };

    const onTouchMove = (e: globalThis.TouchEvent) => {
      if (isOverGlowCard(e.target)) {
        setActive(false);
        return;
      }
      const touch = e.touches[0];
      if (touch) {
        setPos({ x: touch.clientX, y: touch.clientY });
        setActive(true);
      }
    };

    const onLeave = () => setActive(false);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("touchend", onLeave, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("touchend", onLeave);
    };
  }, []);

  const gridMask = `radial-gradient(320px circle at ${pos.x}px ${pos.y}px, black, transparent 75%)`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-canvas"
    >
      {/* Subtle architectural base grid */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: GRID_IMAGE,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Top architectural studio ambient wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 45% at 50% 0%, rgba(238, 240, 245, 0.04) 0%, transparent 70%)",
        }}
      />

      {/* Cursor-following studio light (hidden when hovering a card) */}
      <div
        className={`absolute inset-0 transition-opacity duration-200 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: `radial-gradient(480px circle at ${pos.x}px ${pos.y}px, rgba(${palette.accent.studio.rgb}, 0.07), transparent 65%)`,
        }}
      />

      {/* Cursor-revealed 24px grid (hidden when hovering a card) */}
      <div
        className={`absolute inset-0 transition-opacity duration-200 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundImage: GRID_IMAGE,
          backgroundSize: "24px 24px",
          maskImage: gridMask,
          WebkitMaskImage: gridMask,
        }}
      />
    </div>
  );
}
