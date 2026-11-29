import type { Vec2DLike } from "./types.js";

/**
 * Checks if a 2D vector has any infinite (`±Infinity`) component.
 * @param v - Input vector.
 * @returns `true` if either component is infinite, `false` otherwise.
 */
export function isInfinite2D(v: Vec2DLike): boolean {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  return (
    vx === Number.POSITIVE_INFINITY ||
    vx === Number.NEGATIVE_INFINITY ||
    vy === Number.POSITIVE_INFINITY ||
    vy === Number.NEGATIVE_INFINITY
  );
}
