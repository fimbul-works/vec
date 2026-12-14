import type { Vec4DLike, Vec4Like } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Performs unclamped linear interpolation between two 4D vectors.
 * @param a - Start vector (`t = 0`).
 * @param b - End vector (`t = 1`).
 * @param t - Interpolation parameter.
 * @returns A new `Vec4Like` containing the interpolated vector.
 */
export function lerp4D(a: Vec4DLike, b: Vec4DLike, t: number): Vec4Like;
/**
 * Performs unclamped linear interpolation between two 4D vectors and writes the result into `out`.
 * @param a - Start vector (`t = 0`).
 * @param b - End vector (`t = 1`).
 * @param t - Interpolation parameter.
 * @param out - Target vector to receive the interpolated vector.
 * @returns The `out` vector.
 */
export function lerp4D<TOut extends Vec4DLike>(a: Vec4DLike, b: Vec4DLike, t: number, out: TOut): TOut;
/**
 * Performs unclamped linear interpolation between two 4D vectors.
 * @param a - Start vector (`t = 0`).
 * @param b - End vector (`t = 1`).
 * @param t - Interpolation parameter.
 * @param out - Optional target vector to receive the interpolated vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function lerp4D<TOut extends Vec4DLike>(a: Vec4DLike, b: Vec4DLike, t: number, out?: TOut): Vec4Like | TOut {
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
  return write4D(ax + (bx - ax) * t, ay + (by - ay) * t, az + (bz - az) * t, aw + (bw - aw) * t, out);
}
