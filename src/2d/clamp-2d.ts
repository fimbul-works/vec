import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Clamps the magnitude of a 2D vector between `min` and `max`.
 * @param v - Input vector.
 * @param min - Minimum magnitude.
 * @param max - Maximum magnitude.
 * @returns A new `Vec2Like` containing the clamped vector.
 */
export function clamp2D(v: Vec2DLike, min: number, max: number): Vec2Like;
/**
 * Clamps the magnitude of a 2D vector between `min` and `max` and writes the result into `out`.
 * @param v - Input vector.
 * @param min - Minimum magnitude.
 * @param max - Maximum magnitude.
 * @param out - Target vector to receive the clamped vector.
 * @returns The `out` vector.
 */
export function clamp2D<TOut extends Vec2DLike>(v: Vec2DLike, min: number, max: number, out: TOut): TOut;
/**
 * Clamps the magnitude of a 2D vector between `min` and `max`.
 * @param v - Input vector.
 * @param min - Minimum magnitude.
 * @param max - Maximum magnitude.
 * @param out - Optional target vector to receive the clamped vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function clamp2D<TOut extends Vec2DLike>(v: Vec2DLike, min: number, max: number, out?: TOut): Vec2Like | TOut {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  const m = Math.sqrt(vx * vx + vy * vy);
  if (m > max && m > 0) {
    const f = max / m;
    return write2D(vx * f, vy * f, out);
  }
  if (m < min && m > 0) {
    const f = min / m;
    return write2D(vx * f, vy * f, out);
  }
  return write2D(vx, vy, out);
}
