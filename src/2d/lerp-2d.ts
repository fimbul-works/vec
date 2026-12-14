import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Performs unclamped linear interpolation between two 2D vectors.
 * @param a - Start vector (`t = 0`).
 * @param b - End vector (`t = 1`).
 * @param t - Interpolation parameter.
 * @returns A new `Vec2Like` containing the interpolated vector.
 */
export function lerp2D(a: Vec2DLike, b: Vec2DLike, t: number): Vec2Like;
/**
 * Performs unclamped linear interpolation between two 2D vectors and writes the result into `out`.
 * @param a - Start vector (`t = 0`).
 * @param b - End vector (`t = 1`).
 * @param t - Interpolation parameter.
 * @param out - Target vector to receive the interpolated vector.
 * @returns The `out` vector.
 */
export function lerp2D<TOut extends Vec2DLike>(a: Vec2DLike, b: Vec2DLike, t: number, out: TOut): TOut;
/**
 * Performs unclamped linear interpolation between two 2D vectors.
 * @param a - Start vector (`t = 0`).
 * @param b - End vector (`t = 1`).
 * @param t - Interpolation parameter.
 * @param out - Optional target vector to receive the interpolated vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function lerp2D<TOut extends Vec2DLike>(a: Vec2DLike, b: Vec2DLike, t: number, out?: TOut): Vec2Like | TOut {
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
  return write2D(ax + (bx - ax) * t, ay + (by - ay) * t, out);
}
