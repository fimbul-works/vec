import type { Vec3 } from "./classes/vec3.js";
import type { Vec3DLike } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Performs unclamped linear interpolation between two 3D vectors.
 * @param a - Start vector (`t = 0`).
 * @param b - End vector (`t = 1`).
 * @param t - Interpolation parameter.
 * @returns A new `Vec3` containing the interpolated vector.
 */
export function lerp3D(a: Vec3DLike, b: Vec3DLike, t: number): Vec3;
/**
 * Performs unclamped linear interpolation between two 3D vectors and writes the result into `out`.
 * @param a - Start vector (`t = 0`).
 * @param b - End vector (`t = 1`).
 * @param t - Interpolation parameter.
 * @param out - Target vector to receive the interpolated vector.
 * @returns The `out` vector.
 */
export function lerp3D<TOut extends Vec3DLike>(a: Vec3DLike, b: Vec3DLike, t: number, out: TOut): TOut;
export function lerp3D<TOut extends Vec3DLike>(a: Vec3DLike, b: Vec3DLike, t: number, out?: TOut): Vec3 | TOut {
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
  return write3D(ax + (bx - ax) * t, ay + (by - ay) * t, az + (bz - az) * t, out);
}
