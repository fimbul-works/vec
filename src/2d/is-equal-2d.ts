import type { Vec2DLike } from "./types.js";

/**
 * Checks if two 2D vectors have strictly equal components.
 * @param a - First vector.
 * @param b - Second vector.
 * @returns `true` if `a` and `b` are strictly equal, `false` otherwise.
 */
export function isEqual2D(a: Vec2DLike, b: Vec2DLike): boolean {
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
  return ax === bx && ay === by;
}
