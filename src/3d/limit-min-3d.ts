import type { Vec3 } from "./classes/vec3.js";
import type { Vec3DLike } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Limits the minimum magnitude of a 3D vector.
 * @param v - Input vector.
 * @param min - Minimum allowed magnitude.
 * @returns A new `Vec3` containing the limited vector.
 */
export function limitMin3D(v: Vec3DLike, min: number): Vec3;
/**
 * Limits the minimum magnitude of a 3D vector and writes the result into `out`.
 * @param v - Input vector.
 * @param min - Minimum allowed magnitude.
 * @param out - Target vector to receive the limited vector.
 * @returns The `out` vector.
 */
export function limitMin3D<TOut extends Vec3DLike>(v: Vec3DLike, min: number, out: TOut): TOut;
export function limitMin3D<TOut extends Vec3DLike>(v: Vec3DLike, min: number, out?: TOut): Vec3 | TOut {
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
  if (m < min && m > 0) {
    const f = min / m;
    return write3D(vx * f, vy * f, vz * f, out);
  }
  return write3D(vx, vy, vz, out);
}
