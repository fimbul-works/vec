import type { Vec2DLike } from "./types.js";

/**
 * Calculates the squared magnitude of a 2D vector.
 * @param v - Input vector.
 * @returns Squared magnitude of the vector.
 */
export function magnitudeSq2D(v: Vec2DLike): number {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  return vx * vx + vy * vy;
}
