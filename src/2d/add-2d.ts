import type { Vec2 } from "./classes/vec2.js";
import type { Vec2DLike } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Adds two 2D vectors (`a + b`).
 * @param a - First vector.
 * @param b - Second vector.
 * @returns A new `Vec2` containing the sum.
 */
export function add2D(a: Vec2DLike, b: Vec2DLike): Vec2;
/**
 * Adds two 2D vectors (`a + b`) and writes the result into `out`.
 * @param a - First vector.
 * @param b - Second vector.
 * @param out - Target vector to receive the sum.
 * @returns The `out` vector.
 */
export function add2D<TOut extends Vec2DLike>(a: Vec2DLike, b: Vec2DLike, out: TOut): TOut;
export function add2D<TOut extends Vec2DLike>(a: Vec2DLike, b: Vec2DLike, out?: TOut): Vec2 | TOut {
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
  return write2D(ax + bx, ay + by, out);
}
