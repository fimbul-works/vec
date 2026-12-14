import type { Vec4DLike, Vec4Like } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Projects vector `a` onto vector `b`.
 * @param a - Vector to project.
 * @param b - Vector to project onto.
 * @returns A new `Vec4Like` containing the projected vector.
 */
export function project4D(a: Vec4DLike, b: Vec4DLike): Vec4Like;
/**
 * Projects vector `a` onto vector `b` and writes the result into `out`.
 * @param a - Vector to project.
 * @param b - Vector to project onto.
 * @param out - Target vector to receive the projected vector.
 * @returns The `out` vector.
 */
export function project4D<TOut extends Vec4DLike>(a: Vec4DLike, b: Vec4DLike, out: TOut): TOut;
/**
 * Projects vector `a` onto vector `b`.
 * @param a - Vector to project.
 * @param b - Vector to project onto.
 * @param out - Optional target vector to receive the projected vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function project4D<TOut extends Vec4DLike>(a: Vec4DLike, b: Vec4DLike, out?: TOut): Vec4Like | TOut {
  let ax: number;
  let ay: number;
  let az: number;
  let aw: number;
  let bx: number;
  let by: number;
  let bz: number;
  let bw: number;
  if ("x" in a) {
    ({ x: ax, y: ay, z: az, w: aw } = a);
  } else {
    ax = a[0];
    ay = a[1];
    az = a[2];
    aw = a[3];
  }
  if ("x" in b) {
    ({ x: bx, y: by, z: bz, w: bw } = b);
  } else {
    bx = b[0];
    by = b[1];
    bz = b[2];
    bw = b[3];
  }
  const dotBB = bx * bx + by * by + bz * bz + bw * bw;
  if (dotBB === 0) {
    return write4D(0, 0, 0, 0, out);
  }
  const f = (ax * bx + ay * by + az * bz + aw * bw) / dotBB;
  return write4D(bx * f, by * f, bz * f, bw * f, out);
}
