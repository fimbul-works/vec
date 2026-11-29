import type { Vec2DLike } from "./types.js";

/**
 * Checks if a 2D vector is strictly zero `(0, 0)`.
 * @param v - Input vector.
 * @returns `true` if both components are `0`, `false` otherwise.
 */
export function isZero2D(v: Vec2DLike): boolean {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  return vx === 0 && vy === 0;
}
