import type { Vec3 } from "./classes/vec3.js";
import type { Vec3DLike } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Negates a 3D vector (`-v`).
 * @param v - Input vector.
 * @returns A new `Vec3` containing the negated vector.
 */
export function negate3D(v: Vec3DLike): Vec3;
/**
 * Negates a 3D vector (`-v`) and writes the result into `out`.
 * @param v - Input vector.
 * @param out - Target vector to receive the negated vector.
 * @returns The `out` vector.
 */
export function negate3D<TOut extends Vec3DLike>(v: Vec3DLike, out: TOut): TOut;
export function negate3D<TOut extends Vec3DLike>(v: Vec3DLike, out?: TOut): Vec3 | TOut {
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
  return write3D(-vx, -vy, -vz, out);
}
