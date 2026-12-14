import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Rotates a 2D vector 90 degrees counter-clockwise (`(-y, x)`).
 * @param v - Input vector.
 * @returns A new `Vec2Like` rotated 90 degrees to the left.
 */
export function turnLeft2D(v: Vec2DLike): Vec2Like;
/**
 * Rotates a 2D vector 90 degrees counter-clockwise (`(-y, x)`) and writes the result into `out`.
 * @param v - Input vector.
 * @param out - Target vector to receive the rotated vector.
 * @returns The `out` vector.
 */
export function turnLeft2D<TOut extends Vec2DLike>(v: Vec2DLike, out: TOut): TOut;
/**
 * Rotates a 2D vector 90 degrees counter-clockwise (`(-y, x)`).
 * @param v - Input vector.
 * @param out - Optional target vector to receive the rotated vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function turnLeft2D<TOut extends Vec2DLike>(v: Vec2DLike, out?: TOut): Vec2Like | TOut {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  return write2D(-vy, vx, out);
}
