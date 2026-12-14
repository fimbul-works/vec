import type { Vec4DLike, Vec4Like } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Clones a 4D vector into a new `Vec4Like` instance.
 * @param v - Vector to clone.
 * @returns A new `Vec4Like` with the same components.
 */
export function clone4D(v: Vec4DLike): Vec4Like;
/**
 * Copies the components of `v` into `out`.
 * @param v - Vector to clone.
 * @param out - Target vector to receive the cloned components.
 * @returns The `out` vector.
 */
export function clone4D<TOut extends Vec4DLike>(v: Vec4DLike, out: TOut): TOut;
/**
 * Copies all Cartesian components of the source vector.
 * @param v - Vector to clone.
 * @param out - Optional target vector to receive the cloned components.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function clone4D<TOut extends Vec4DLike>(v: Vec4DLike, out?: TOut): Vec4Like | TOut {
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
  return write4D(vx, vy, vz, vw, out);
}
