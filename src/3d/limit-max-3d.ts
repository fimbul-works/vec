import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Limits the maximum magnitude of a 3D vector.
 * @param v - Input vector.
 * @param max - Maximum allowed magnitude.
 * @returns A new `Vec3Like` containing the limited vector.
 */
export function limitMax3D(v: Vec3DLike, max: number): Vec3Like;
/**
 * Limits the maximum magnitude of a 3D vector and writes the result into `out`.
 * @param v - Input vector.
 * @param max - Maximum allowed magnitude.
 * @param out - Target vector to receive the limited vector.
 * @returns The `out` vector.
 */
export function limitMax3D<TOut extends Vec3DLike>(v: Vec3DLike, max: number, out: TOut): TOut;
/**
 * Limits the maximum magnitude of a 3D vector.
 * @param v - Input vector.
 * @param max - Maximum allowed magnitude.
 * @param out - Optional target vector to receive the limited vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function limitMax3D<TOut extends Vec3DLike>(v: Vec3DLike, max: number, out?: TOut): Vec3Like | TOut {
  let vx: number;
  let vy: number;
  let vz: number;
  if ("x" in v) {
    ({ x: vx, y: vy, z: vz } = v);
  } else {
    vx = v[0];
    vy = v[1];
    vz = v[2];
  }
  const m = Math.sqrt(vx * vx + vy * vy + vz * vz);
  if (m > max && m > 0) {
    const f = max / m;
    return write3D(vx * f, vy * f, vz * f, out);
  }
  return write3D(vx, vy, vz, out);
}
