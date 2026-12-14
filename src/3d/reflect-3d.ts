import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Reflects a 3D vector across a normalized `normal` vector.
 * @param v - Vector to reflect.
 * @param normal - Normalized normal vector to reflect across.
 * @returns A new `Vec3Like` containing the reflected vector.
 */
export function reflect3D(v: Vec3DLike, normal: Vec3DLike): Vec3Like;
/**
 * Reflects a 3D vector across a normalized `normal` vector and writes the result into `out`.
 * @param v - Vector to reflect.
 * @param normal - Normalized normal vector to reflect across.
 * @param out - Target vector to receive the reflected vector.
 * @returns The `out` vector.
 */
export function reflect3D<TOut extends Vec3DLike>(v: Vec3DLike, normal: Vec3DLike, out: TOut): TOut;
/**
 * Reflects a 3D vector across a normalized `normal` vector.
 * @param v - Vector to reflect.
 * @param normal - Normalized normal vector to reflect across.
 * @param out - Optional target vector to receive the reflected vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function reflect3D<TOut extends Vec3DLike>(v: Vec3DLike, normal: Vec3DLike, out?: TOut): Vec3Like | TOut {
  let vx: number;
  let vy: number;
  let vz: number;
  let nx: number;
  let ny: number;
  let nz: number;
  if ("x" in v) {
    ({ x: vx, y: vy, z: vz } = v);
  } else {
    vx = v[0];
    vy = v[1];
    vz = v[2];
  }
  if ("x" in normal) {
    ({ x: nx, y: ny, z: nz } = normal);
  } else {
    nx = normal[0];
    ny = normal[1];
    nz = normal[2];
  }
  const d = 2 * (vx * nx + vy * ny + vz * nz);
  return write3D(vx - d * nx, vy - d * ny, vz - d * nz, out);
}
