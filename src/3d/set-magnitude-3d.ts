import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Sets the magnitude (length) of a 3D vector while maintaining its direction.
 * @param v - Input vector.
 * @param newMag - Target magnitude.
 * @returns A new `Vec3Like` with the adjusted magnitude.
 */
export function setMagnitude3D(v: Vec3DLike, newMag: number): Vec3Like;
/**
 * Sets the magnitude (length) of a 3D vector while maintaining its direction, writing into `out`.
 * @param v - Input vector.
 * @param newMag - Target magnitude.
 * @param out - Target vector to receive the result.
 * @returns The `out` vector.
 */
export function setMagnitude3D<TOut extends Vec3DLike>(v: Vec3DLike, newMag: number, out: TOut): TOut;
/**
 * Sets the magnitude (length) of a 3D vector while maintaining its direction.
 * @param v - Input vector.
 * @param newMag - Target magnitude.
 * @param out - Optional target vector to receive the result.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function setMagnitude3D<TOut extends Vec3DLike>(v: Vec3DLike, newMag: number, out?: TOut): Vec3Like | TOut {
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
  if (m === 0) {
    return write3D(0, 0, 0, out);
  }
  const f = newMag / m;
  return write3D(vx * f, vy * f, vz * f, out);
}
