import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Subtracts vector `b` from vector `a` (`a - b`).
 * @param a - First vector.
 * @param b - Second vector.
 * @returns A new `Vec2Like` containing the difference.
 */
export function subtract2D(a: Vec2DLike, b: Vec2DLike): Vec2Like;
/**
 * Subtracts vector `b` from vector `a` (`a - b`) and writes the result into `out`.
 * @param a - First vector.
 * @param b - Second vector.
 * @param out - Target vector to receive the difference.
 * @returns The `out` vector.
 */
export function subtract2D<TOut extends Vec2DLike>(a: Vec2DLike, b: Vec2DLike, out: TOut): TOut;
/**
 * Subtracts vector `b` from vector `a` (`a - b`).
 * @param a - First vector.
 * @param b - Second vector.
 * @param out - Optional target vector to receive the difference.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function subtract2D<TOut extends Vec2DLike>(a: Vec2DLike, b: Vec2DLike, out?: TOut): Vec2Like | TOut {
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
  return write2D(ax - bx, ay - by, out);
}
