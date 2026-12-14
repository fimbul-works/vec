import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.
 * @param v - Input vector.
 * @param target - Target direction vector.
 * @returns A new `Vec2Like` pointing towards `target` with the magnitude of `v`.
 */
export function lookAt2D(v: Vec2DLike, target: Vec2DLike): Vec2Like;
/**
 * Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude, writing into `out`.
 * @param v - Input vector.
 * @param target - Target direction vector.
 * @param out - Target vector to receive the result.
 * @returns The `out` vector.
 */
export function lookAt2D<TOut extends Vec2DLike>(v: Vec2DLike, target: Vec2DLike, out: TOut): TOut;
/**
 * Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.
 * @param v - Input vector.
 * @param target - Target direction vector.
 * @param out - Optional target vector to receive the result.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function lookAt2D<TOut extends Vec2DLike>(v: Vec2DLike, target: Vec2DLike, out?: TOut): Vec2Like | TOut {
  let vx: number;
  let vy: number;
  let tx: number;
  let ty: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  if ("x" in target) {
    ({ x: tx, y: ty } = target);
  } else {
    tx = target[0];
    ty = target[1];
  }
  const tm = Math.sqrt(tx * tx + ty * ty);
  if (tm === 0) {
    return write2D(0, 0, out);
  }
  const m = Math.sqrt(vx * vx + vy * vy);
  const f = m / tm;
  return write2D(tx * f, ty * f, out);
}
