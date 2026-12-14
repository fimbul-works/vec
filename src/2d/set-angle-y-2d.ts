import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/write-2d.js";

/**
 * Sets the angle between the vector and the positive y-axis, maintaining the vector's magnitude.
 * @param v - Input vector.
 * @param phi - The new angle in radians.
 * @returns A new `Vec2Like` containing the rotated vector.
 */
export function setAngleY2D(v: Vec2DLike, phi: number): Vec2Like;
/**
 * Sets the angle between the vector and the positive y-axis, maintaining the vector's magnitude and writes the result into `out`.
 * @param v - Input vector.
 * @param phi - The new angle in radians.
 * @param out - Target vector to receive the rotated vector.
 * @returns The `out` vector.
 */
export function setAngleY2D<TOut extends Vec2DLike>(v: Vec2DLike, phi: number, out: TOut): TOut;
/**
 * Sets the angle between the vector and the positive y-axis, maintaining the vector's magnitude.
 * @param v - Input vector.
 * @param phi - The new angle in radians.
 * @param out - Optional target vector to receive the rotated vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function setAngleY2D<TOut extends Vec2DLike>(v: Vec2DLike, phi: number, out?: TOut): Vec2Like | TOut {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  const m = Math.sqrt(vx * vx + vy * vy);
  return write2D(m * -Math.sin(phi), m * Math.cos(phi), out);
}
