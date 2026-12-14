import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Clamps the magnitude of a 3D vector between `min` and `max`.
 * @param v - Input vector.
 * @param min - Minimum magnitude.
 * @param max - Maximum magnitude.
 * @returns A new `Vec3Like` containing the clamped vector.
 */
export function clamp3D(v: Vec3DLike, min: number, max: number): Vec3Like;
/**
 * Clamps the magnitude of a 3D vector between `min` and `max` and writes the result into `out`.
 * @param v - Input vector.
 * @param min - Minimum magnitude.
 * @param max - Maximum magnitude.
 * @param out - Target vector to receive the clamped vector.
 * @returns The `out` vector.
 */
export function clamp3D<TOut extends Vec3DLike>(v: Vec3DLike, min: number, max: number, out: TOut): TOut;
/**
 * Clamps the magnitude of a 3D vector between `min` and `max`.
 * @param v - Input vector.
 * @param min - Minimum magnitude.
 * @param max - Maximum magnitude.
 * @param out - Optional target vector to receive the clamped vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function clamp3D<TOut extends Vec3DLike>(v: Vec3DLike, min: number, max: number, out?: TOut): Vec3Like | TOut {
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
  if (m < min && m > 0) {
    const f = min / m;
    return write3D(vx * f, vy * f, vz * f, out);
  }
  return write3D(vx, vy, vz, out);
}
