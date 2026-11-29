import { PI2 } from "../constants.js";
import type { Vec2DLike } from "./types.js";

/**
 * Gets the angle between a 2D vector and the positive y-axis in radians.
 * @param v - Input vector.
 * @returns Angle in radians, always in the range `[0, 2π)`.
 */
export function angleY2D(v: Vec2DLike): number {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  const a = -Math.atan2(vx, vy);
  return a < 0 ? a + PI2 : a;
}
