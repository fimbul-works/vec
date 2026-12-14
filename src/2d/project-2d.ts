import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Projects vector `a` onto vector `b`.
 * @param a - Vector to project.
 * @param b - Vector to project onto.
 * @returns A new `Vec2Like` containing the projected vector.
 */
export function project2D(a: Vec2DLike, b: Vec2DLike): Vec2Like;
/**
 * Projects vector `a` onto vector `b` and writes the result into `out`.
 * @param a - Vector to project.
 * @param b - Vector to project onto.
 * @param out - Target vector to receive the projected vector.
 * @returns The `out` vector.
 */
export function project2D<TOut extends Vec2DLike>(a: Vec2DLike, b: Vec2DLike, out: TOut): TOut;
/**
 * Projects vector `a` onto vector `b`.
 * @param a - Vector to project.
 * @param b - Vector to project onto.
 * @param out - Optional target vector to receive the projected vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function project2D<TOut extends Vec2DLike>(a: Vec2DLike, b: Vec2DLike, out?: TOut): Vec2Like | TOut {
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
  const dotBB = bx * bx + by * by;
  if (dotBB === 0) {
    return write2D(0, 0, out);
  }
  const f = (ax * bx + ay * by) / dotBB;
  return write2D(bx * f, by * f, out);
}
