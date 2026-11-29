import type { Vec2DLike } from "./types.js";

/**
 * Checks if a 2D vector has any `NaN` component.
 * @param v - Input vector.
 * @returns `true` if either component is `NaN`, `false` otherwise.
 */
export function isNaN2D(v: Vec2DLike): boolean {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  return Number.isNaN(vx) || Number.isNaN(vy);
}
