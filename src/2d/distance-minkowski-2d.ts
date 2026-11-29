import type { Vec2DLike } from "./types.js";

/**
 * Calculates the Minkowski distance of order `p` between two 2D vectors.
 * @param a - First vector.
 * @param b - Second vector.
 * @param p - Order of the Minkowski distance.
 * @returns Minkowski distance.
 */
export function distanceMinkowski2D(a: Vec2DLike, b: Vec2DLike, p: number): number {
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
  return (Math.abs(ax - bx) ** p + Math.abs(ay - by) ** p) ** (1 / p);
}
