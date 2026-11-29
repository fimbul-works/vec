import type { Vec3 } from "./classes/vec3.js";
import type { Vec3DLike } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Scales a 3D vector by a scalar value.
 * @param v - Input vector.
 * @param scalar - Scalar multiplier.
 * @returns A new `Vec3` containing the scaled vector.
 */
export function scale3D(v: Vec3DLike, scalar: number): Vec3;
/**
 * Scales a 3D vector by a scalar value and writes the result into `out`.
 * @param v - Input vector.
 * @param scalar - Scalar multiplier.
 * @param out - Target vector to receive the scaled vector.
 * @returns The `out` vector.
 */
export function scale3D<TOut extends Vec3DLike>(v: Vec3DLike, scalar: number, out: TOut): TOut;
export function scale3D<TOut extends Vec3DLike>(v: Vec3DLike, scalar: number, out?: TOut): Vec3 | TOut {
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
  return write3D(vx * scalar, vy * scalar, vz * scalar, out);
}
