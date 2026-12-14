import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/write-2d.js";

/**
 * Sets the magnitude (length) of a 2D vector while maintaining its direction.
 * @param v - Input vector.
 * @param newMag - Target magnitude.
 * @returns A new `Vec2Like` with the adjusted magnitude.
 */
export function setMagnitude2D(v: Vec2DLike, newMag: number): Vec2Like;
/**
 * Sets the magnitude (length) of a 2D vector while maintaining its direction, writing into `out`.
 * @param v - Input vector.
 * @param newMag - Target magnitude.
 * @param out - Target vector to receive the result.
 * @returns The `out` vector.
 */
export function setMagnitude2D<TOut extends Vec2DLike>(v: Vec2DLike, newMag: number, out: TOut): TOut;
/**
 * Sets the magnitude (length) of a 2D vector while maintaining its direction.
 * @param v - Input vector.
 * @param newMag - Target magnitude.
 * @param out - Optional target vector to receive the result.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function setMagnitude2D<TOut extends Vec2DLike>(v: Vec2DLike, newMag: number, out?: TOut): Vec2Like | TOut {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  const m = Math.sqrt(vx * vx + vy * vy);
  if (m === 0) {
    return write2D(0, 0, out);
  }
  const f = newMag / m;
  return write2D(vx * f, vy * f, out);
}
