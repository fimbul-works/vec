import type { Vec2DLike } from "./types.js";

/**
 * Calculates the magnitude (length) of a 2D vector.
 * @param v - Input vector.
 * @returns Magnitude of the vector.
 */
export function magnitude2D(v: Vec2DLike): number {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  return Math.sqrt(vx * vx + vy * vy);
}
