import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Normalizes a 3D vector to unit length (returns `(0, 0, 0)` for a zero vector).
 * @param v - Input vector.
 * @returns A new `Vec3Like` containing the normalized vector.
 */
export function normalize3D(v: Vec3DLike): Vec3Like;
/**
 * Normalizes a 3D vector to unit length and writes the result into `out`.
 * @param v - Input vector.
 * @param out - Target vector to receive the normalized vector.
 * @returns The `out` vector.
 */
export function normalize3D<TOut extends Vec3DLike>(v: Vec3DLike, out: TOut): TOut;
/**
 * Normalizes a 3D vector to unit length (returns `(0, 0, 0)` for a zero vector).
 * @param v - Input vector.
 * @param out - Optional target vector to receive the normalized vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function normalize3D<TOut extends Vec3DLike>(v: Vec3DLike, out?: TOut): Vec3Like | TOut {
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
  return m === 0 ? write3D(0, 0, 0, out) : write3D(vx / m, vy / m, vz / m, out);
}
