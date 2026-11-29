import type { Vec2DLike } from "./types.js";

/**
 * Calculates the signed angle between two 2D vectors in radians.
 * @param a - First vector.
 * @param b - Second vector.
 * @returns Angle between the vectors in radians.
 */
export function angleBetween2D(a: Vec2DLike, b: Vec2DLike): number {
  let ax: number;
  let ay: number;
  let bx: number;
  let by: number;
  if ("x" in a) {
    ({ x: ax, y: ay } = a);
  } else {
    ax = a[0];
    ay = a[1];
  }
  if ("x" in b) {
    ({ x: bx, y: by } = b);
  } else {
    bx = b[0];
    by = b[1];
  }
  return Math.atan2(ax * by - ay * bx, ax * bx + ay * by);
}
