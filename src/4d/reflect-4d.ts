import type { Vec4DLike, Vec4Like } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Reflects a 4D vector across a normalized `normal` vector.
 * @param v - Vector to reflect.
 * @param normal - Normalized normal vector to reflect across.
 * @returns A new `Vec4Like` containing the reflected vector.
 */
export function reflect4D(v: Vec4DLike, normal: Vec4DLike): Vec4Like;
/**
 * Reflects a 4D vector across a normalized `normal` vector and writes the result into `out`.
 * @param v - Vector to reflect.
 * @param normal - Normalized normal vector to reflect across.
 * @param out - Target vector to receive the reflected vector.
 * @returns The `out` vector.
 */
export function reflect4D<TOut extends Vec4DLike>(v: Vec4DLike, normal: Vec4DLike, out: TOut): TOut;
/**
 * Reflects a 4D vector across a normalized `normal` vector.
 * @param v - Vector to reflect.
 * @param normal - Normalized normal vector to reflect across.
 * @param out - Optional target vector to receive the reflected vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function reflect4D<TOut extends Vec4DLike>(v: Vec4DLike, normal: Vec4DLike, out?: TOut): Vec4Like | TOut {
  let vx: number;
  let vy: number;
  let vz: number;
  let vw: number;
  let nx: number;
  let ny: number;
  let nz: number;
  let nw: number;
  if ("x" in v) {
    ({ x: vx, y: vy, z: vz, w: vw } = v);
  } else {
    vx = v[0];
    vy = v[1];
    vz = v[2];
    vw = v[3];
  }
  if ("x" in normal) {
    ({ x: nx, y: ny, z: nz, w: nw } = normal);
  } else {
    nx = normal[0];
    ny = normal[1];
    nz = normal[2];
    nw = normal[3];
  }
  const d = 2 * (vx * nx + vy * ny + vz * nz + vw * nw);
  return write4D(vx - d * nx, vy - d * ny, vz - d * nz, vw - d * nw, out);
}
