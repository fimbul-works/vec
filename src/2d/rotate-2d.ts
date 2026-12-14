import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Rotates a 2D vector counter-clockwise around the origin by `phi` radians.
 * @param v - Input vector.
 * @param phi - Rotation angle in radians.
 * @returns A new `Vec2Like` containing the rotated vector.
 */
export function rotate2D(v: Vec2DLike, phi: number): Vec2Like;
/**
 * Rotates a 2D vector counter-clockwise around the origin by `phi` radians and writes the result into `out`.
 * @param v - Input vector.
 * @param phi - Rotation angle in radians.
 * @param out - Target vector to receive the rotated vector.
 * @returns The `out` vector.
 */
export function rotate2D<TOut extends Vec2DLike>(v: Vec2DLike, phi: number, out: TOut): TOut;
/**
 * Rotates a 2D vector counter-clockwise around the origin by `phi` radians.
 * @param v - Input vector.
 * @param phi - Rotation angle in radians.
 * @param out - Optional target vector to receive the rotated vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function rotate2D<TOut extends Vec2DLike>(v: Vec2DLike, phi: number, out?: TOut): Vec2Like | TOut {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  const c = Math.cos(phi);
  const s = Math.sin(phi);
  return write2D(vx * c - vy * s, vx * s + vy * c, out);
}
