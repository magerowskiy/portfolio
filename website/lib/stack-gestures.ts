export type Point = { x: number; y: number };
export type HitRect = { left: number; right: number; top: number; bottom: number };

export function swingAngles(dx: number, dy: number) {
  return { angle: 14 * Math.tanh(dx / 220), tilt: -6 * Math.tanh(dy / 160) };
}

/** Segment testing catches cards even when a fast sweep skips a pointer event. */
export function crossesCard(from: Point, to: Point, rect: HitRect) {
  let enter = 0;
  let leave = 1;
  for (const [start, delta, low, high] of [
    [from.x, to.x - from.x, rect.left, rect.right],
    [from.y, to.y - from.y, rect.top, rect.bottom],
  ]) {
    if (delta === 0) {
      if (start < low || start > high) return false;
      continue;
    }
    const a = (low - start) / delta;
    const b = (high - start) / delta;
    enter = Math.max(enter, Math.min(a, b));
    leave = Math.min(leave, Math.max(a, b));
    if (enter > leave) return false;
  }
  return true;
}
