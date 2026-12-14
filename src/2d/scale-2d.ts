import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Scales a 2D vector by a scalar value.
 * @param v - Input vector.
 * @param scalar - Scalar multiplier.
 * @returns A new `Vec2Like` containing the scaled vector.
 */
export function scale2D(v: Vec2DLike, scalar: number): Vec2Like;
/**
 * Scales a 2D vector by a scalar value and writes the result into `out`.
 * @param v - Input vector.
 * @param scalar - Scalar multiplier.
 * @param out - Target vector to receive the scaled vector.
 * @returns The `out` vector.
 */
export function scale2D<TOut extends Vec2DLike>(v: Vec2DLike, scalar: number, out: TOut): TOut;
/**
 * Scales a 2D vector by a scalar value.
 * @param v - Input vector.
 * @param scalar - Scalar multiplier.
 * @param out - Optional target vector to receive the scaled vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function scale2D<TOut extends Vec2DLike>(v: Vec2DLike, scalar: number, out?: TOut): Vec2Like | TOut {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  return write2D(vx * scalar, vy * scalar, out);
}
