import type { Vec3 } from "./classes/vec3.js";
import type { Vec3DLike } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Normalizes a 3D vector to unit length (returns `(0, 0, 0)` for a zero vector).
 * @param v - Input vector.
 * @returns A new `Vec3` containing the normalized vector.
 */
export function normalize3D(v: Vec3DLike): Vec3;
/**
 * Normalizes a 3D vector to unit length and writes the result into `out`.
 * @param v - Input vector.
 * @param out - Target vector to receive the normalized vector.
 * @returns The `out` vector.
 */
export function normalize3D<TOut extends Vec3DLike>(v: Vec3DLike, out: TOut): TOut;
export function normalize3D<TOut extends Vec3DLike>(v: Vec3DLike, out?: TOut): Vec3 | TOut {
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
