import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Limits the maximum magnitude of a 2D vector.
 * @param v - Input vector.
 * @param max - Maximum allowed magnitude.
 * @returns A new `Vec2Like` containing the limited vector.
 */
export function limitMax2D(v: Vec2DLike, max: number): Vec2Like;
/**
 * Limits the maximum magnitude of a 2D vector and writes the result into `out`.
 * @param v - Input vector.
 * @param max - Maximum allowed magnitude.
 * @param out - Target vector to receive the limited vector.
 * @returns The `out` vector.
 */
export function limitMax2D<TOut extends Vec2DLike>(v: Vec2DLike, max: number, out: TOut): TOut;
/**
 * Limits the maximum magnitude of a 2D vector.
 * @param v - Input vector.
 * @param max - Maximum allowed magnitude.
 * @param out - Optional target vector to receive the limited vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function limitMax2D<TOut extends Vec2DLike>(v: Vec2DLike, max: number, out?: TOut): Vec2Like | TOut {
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
  return write2D(vx, vy, out);
}
