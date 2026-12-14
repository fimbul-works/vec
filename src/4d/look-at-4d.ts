import type { Vec4DLike, Vec4Like } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.
 * @param v - Input vector.
 * @param target - Target direction vector.
 * @returns A new `Vec4Like` pointing towards `target` with the magnitude of `v`.
 */
export function lookAt4D(v: Vec4DLike, target: Vec4DLike): Vec4Like;
/**
 * Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude, writing into `out`.
 * @param v - Input vector.
 * @param target - Target direction vector.
 * @param out - Target vector to receive the result.
 * @returns The `out` vector.
 */
export function lookAt4D<TOut extends Vec4DLike>(v: Vec4DLike, target: Vec4DLike, out: TOut): TOut;
/**
 * Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.
 * @param v - Input vector.
 * @param target - Target direction vector.
 * @param out - Optional target vector to receive the result.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function lookAt4D<TOut extends Vec4DLike>(v: Vec4DLike, target: Vec4DLike, out?: TOut): Vec4Like | TOut {
  let vx: number;
  let vy: number;
  let vz: number;
  let vw: number;
  let tx: number;
  let ty: number;
  let tz: number;
  let tw: number;
  if ("x" in v) {
    ({ x: vx, y: vy, z: vz, w: vw } = v);
  } else {
    vx = v[0];
    vy = v[1];
    vz = v[2];
    vw = v[3];
  }
  if ("x" in target) {
    ({ x: tx, y: ty, z: tz, w: tw } = target);
  } else {
    tx = target[0];
    ty = target[1];
    tz = target[2];
    tw = target[3];
  }
  const tm = Math.sqrt(tx * tx + ty * ty + tz * tz + tw * tw);
  if (tm === 0) {
    return write4D(0, 0, 0, 0, out);
  }
  const m = Math.sqrt(vx * vx + vy * vy + vz * vz + vw * vw);
  const f = m / tm;
  return write4D(tx * f, ty * f, tz * f, tw * f, out);
}
