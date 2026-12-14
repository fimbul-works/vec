import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Rotates a 3D vector around the y-axis by `phi` radians.
 * @param v - Input vector.
 * @param phi - Rotation angle in radians.
 * @returns A new `Vec3Like` containing the rotated vector.
 */
export function rotateY3D(v: Vec3DLike, phi: number): Vec3Like;
/**
 * Rotates a 3D vector around the y-axis by `phi` radians and writes the result into `out`.
 * @param v - Input vector.
 * @param phi - Rotation angle in radians.
 * @param out - Target vector to receive the rotated vector.
 * @returns The `out` vector.
 */
export function rotateY3D<TOut extends Vec3DLike>(v: Vec3DLike, phi: number, out: TOut): TOut;
/**
 * Rotates a 3D vector around the y-axis by `phi` radians.
 * @param v - Input vector.
 * @param phi - Rotation angle in radians.
 * @param out - Optional target vector to receive the rotated vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function rotateY3D<TOut extends Vec3DLike>(v: Vec3DLike, phi: number, out?: TOut): Vec3Like | TOut {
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
  const c = Math.cos(phi);
  const s = Math.sin(phi);
  return write3D(vx * c + vz * s, vy, -vx * s + vz * c, out);
}
