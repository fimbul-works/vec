import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Calculates the cross product of two 3D vectors (`a × b`).
 * @param a - First vector.
 * @param b - Second vector.
 * @returns A new `Vec3Like` containing the cross product.
 */
export function cross3D(a: Vec3DLike, b: Vec3DLike): Vec3Like;
/**
 * Calculates the cross product of two 3D vectors (`a × b`) and writes the result into `out`.
 * @param a - First vector.
 * @param b - Second vector.
 * @param out - Target vector to receive the cross product.
 * @returns The `out` vector.
 */
export function cross3D<TOut extends Vec3DLike>(a: Vec3DLike, b: Vec3DLike, out: TOut): TOut;
/**
 * Calculates the cross product of two 3D vectors (`a × b`).
 * @param a - First vector.
 * @param b - Second vector.
 * @param out - Optional target vector to receive the cross product.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function cross3D<TOut extends Vec3DLike>(a: Vec3DLike, b: Vec3DLike, out?: TOut): Vec3Like | TOut {
  let ax: number;
  let ay: number;
  let az: number;
  let bx: number;
  let by: number;
  let bz: number;
  if ("x" in a) {
    ({ x: ax, y: ay, z: az } = a);
  } else {
    ax = a[0];
    ay = a[1];
    az = a[2];
  }
  if ("x" in b) {
    ({ x: bx, y: by, z: bz } = b);
  } else {
    bx = b[0];
    by = b[1];
    bz = b[2];
  }
  return write3D(ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx, out);
}
