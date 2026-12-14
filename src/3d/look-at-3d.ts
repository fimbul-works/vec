import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.
 * @param v - Input vector.
 * @param target - Target direction vector.
 * @returns A new `Vec3Like` pointing towards `target` with the magnitude of `v`.
 */
export function lookAt3D(v: Vec3DLike, target: Vec3DLike): Vec3Like;
/**
 * Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude, writing into `out`.
 * @param v - Input vector.
 * @param target - Target direction vector.
 * @param out - Target vector to receive the result.
 * @returns The `out` vector.
 */
export function lookAt3D<TOut extends Vec3DLike>(v: Vec3DLike, target: Vec3DLike, out: TOut): TOut;
/**
 * Reorients vector `v` to point in the direction of `target` while preserving `v`'s magnitude.
 * @param v - Input vector.
 * @param target - Target direction vector.
 * @param out - Optional target vector to receive the result.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function lookAt3D<TOut extends Vec3DLike>(v: Vec3DLike, target: Vec3DLike, out?: TOut): Vec3Like | TOut {
  let vx: number;
  let vy: number;
  let vz: number;
  let tx: number;
  let ty: number;
  let tz: number;
  if ("x" in v) {
    ({ x: vx, y: vy, z: vz } = v);
  } else {
    vx = v[0];
    vy = v[1];
    vz = v[2];
  }
  if ("x" in target) {
    ({ x: tx, y: ty, z: tz } = target);
  } else {
    tx = target[0];
    ty = target[1];
    tz = target[2];
  }
  const tm = Math.sqrt(tx * tx + ty * ty + tz * tz);
  if (tm === 0) {
    return write3D(0, 0, 0, out);
  }
  const m = Math.sqrt(vx * vx + vy * vy + vz * vz);
  const f = m / tm;
  return write3D(tx * f, ty * f, tz * f, out);
}
