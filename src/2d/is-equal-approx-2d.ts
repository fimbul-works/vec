import type { Vec2DLike } from "./types.js";

/**
 * Compares two 2D vectors within an epsilon tolerance per component.
 * @param a - First vector.
 * @param b - Second vector.
 * @param epsilon - Maximum component-wise difference allowed (default: `Number.EPSILON`).
 * @returns `true` if the vectors are approximately equal, `false` otherwise.
 */
export function isEqualApprox2D(a: Vec2DLike, b: Vec2DLike, epsilon: number = Number.EPSILON): boolean {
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
  return Math.abs(ax - bx) <= epsilon && Math.abs(ay - by) <= epsilon;
}
