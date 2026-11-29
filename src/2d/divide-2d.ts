import type { Vec2 } from "./classes/vec2.js";
import type { Vec2DLike } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Divides vector `a` by vector `b` component-wise (`a / b`).
 * @param a - Dividend vector.
 * @param b - Divisor vector.
 * @returns A new `Vec2` containing the component-wise quotient.
 */
export function divide2D(a: Vec2DLike, b: Vec2DLike): Vec2;
/**
 * Divides vector `a` by vector `b` component-wise (`a / b`) and writes the result into `out`.
 * @param a - Dividend vector.
 * @param b - Divisor vector.
 * @param out - Target vector to receive the quotient.
 * @returns The `out` vector.
 */
export function divide2D<TOut extends Vec2DLike>(a: Vec2DLike, b: Vec2DLike, out: TOut): TOut;
export function divide2D<TOut extends Vec2DLike>(a: Vec2DLike, b: Vec2DLike, out?: TOut): Vec2 | TOut {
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
  return write2D(ax / bx, ay / by, out);
}
