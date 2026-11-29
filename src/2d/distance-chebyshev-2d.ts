import type { Vec2DLike } from "./types.js";

/**
 * Calculates the Chebyshev distance between two 2D vectors.
 * @param a - First vector.
 * @param b - Second vector.
 * @returns Chebyshev distance.
 */
export function distanceChebyshev2D(a: Vec2DLike, b: Vec2DLike): number {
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
  const absX = Math.abs(ax - bx);
  const absY = Math.abs(ay - by);
  return absX >= absY ? absX : absY;
}
