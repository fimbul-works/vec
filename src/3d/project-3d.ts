import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Projects vector `a` onto vector `b`.
 * @param a - Vector to project.
 * @param b - Vector to project onto.
 * @returns A new `Vec3Like` containing the projected vector.
 */
export function project3D(a: Vec3DLike, b: Vec3DLike): Vec3Like;
/**
 * Projects vector `a` onto vector `b` and writes the result into `out`.
 * @param a - Vector to project.
 * @param b - Vector to project onto.
 * @param out - Target vector to receive the projected vector.
 * @returns The `out` vector.
 */
export function project3D<TOut extends Vec3DLike>(a: Vec3DLike, b: Vec3DLike, out: TOut): TOut;
/**
 * Projects vector `a` onto vector `b`.
 * @param a - Vector to project.
 * @param b - Vector to project onto.
 * @param out - Optional target vector to receive the projected vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function project3D<TOut extends Vec3DLike>(a: Vec3DLike, b: Vec3DLike, out?: TOut): Vec3Like | TOut {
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
  const dotBB = bx * bx + by * by + bz * bz;
  if (dotBB === 0) {
    return write3D(0, 0, 0, out);
  }
  const f = (ax * bx + ay * by + az * bz) / dotBB;
  return write3D(bx * f, by * f, bz * f, out);
}
