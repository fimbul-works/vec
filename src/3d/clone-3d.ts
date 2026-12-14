import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Clones a 3D vector into a new `Vec3Like` instance.
 * @param v - Vector to clone.
 * @returns A new `Vec3Like` with the same components.
 */
export function clone3D(v: Vec3DLike): Vec3Like;
/**
 * Copies the components of `v` into `out`.
 * @param v - Vector to clone.
 * @param out - Target vector to receive the cloned components.
 * @returns The `out` vector.
 */
export function clone3D<TOut extends Vec3DLike>(v: Vec3DLike, out: TOut): TOut;
/**
 * Copies all Cartesian components of the source vector.
 * @param v - Vector to clone.
 * @param out - Optional target vector to receive the cloned components.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function clone3D<TOut extends Vec3DLike>(v: Vec3DLike, out?: TOut): Vec3Like | TOut {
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
  return write3D(vx, vy, vz, out);
}
