import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Negates a 2D vector (`-v`).
 * @param v - Input vector.
 * @returns A new `Vec2Like` containing the negated vector.
 */
export function negate2D(v: Vec2DLike): Vec2Like;
/**
 * Negates a 2D vector (`-v`) and writes the result into `out`.
 * @param v - Input vector.
 * @param out - Target vector to receive the negated vector.
 * @returns The `out` vector.
 */
export function negate2D<TOut extends Vec2DLike>(v: Vec2DLike, out: TOut): TOut;
/**
 * Negates a 2D vector (`-v`).
 * @param v - Input vector.
 * @param out - Optional target vector to receive the negated vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function negate2D<TOut extends Vec2DLike>(v: Vec2DLike, out?: TOut): Vec2Like | TOut {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  return write2D(-vx, -vy, out);
}
