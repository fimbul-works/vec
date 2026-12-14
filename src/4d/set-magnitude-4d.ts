import type { Vec4DLike, Vec4Like } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Sets the magnitude (length) of a 4D vector while maintaining its direction.
 * @param v - Input vector.
 * @param newMag - Target magnitude.
 * @returns A new `Vec4Like` with the adjusted magnitude.
 */
export function setMagnitude4D(v: Vec4DLike, newMag: number): Vec4Like;
/**
 * Sets the magnitude (length) of a 4D vector while maintaining its direction, writing into `out`.
 * @param v - Input vector.
 * @param newMag - Target magnitude.
 * @param out - Target vector to receive the result.
 * @returns The `out` vector.
 */
export function setMagnitude4D<TOut extends Vec4DLike>(v: Vec4DLike, newMag: number, out: TOut): TOut;
/**
 * Sets the magnitude (length) of a 4D vector while maintaining its direction.
 * @param v - Input vector.
 * @param newMag - Target magnitude.
 * @param out - Optional target vector to receive the result.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function setMagnitude4D<TOut extends Vec4DLike>(v: Vec4DLike, newMag: number, out?: TOut): Vec4Like | TOut {
  let vx: number;
  let vy: number;
  let vz: number;
  let vw: number;
  if ("x" in v) {
    ({ x: vx, y: vy, z: vz, w: vw } = v);
  } else {
    vx = v[0];
    vy = v[1];
    vz = v[2];
    vw = v[3];
  }
  const m = Math.sqrt(vx * vx + vy * vy + vz * vz + vw * vw);
  if (m === 0) {
    return write4D(0, 0, 0, 0, out);
  }
  const f = newMag / m;
  return write4D(vx * f, vy * f, vz * f, vw * f, out);
}
