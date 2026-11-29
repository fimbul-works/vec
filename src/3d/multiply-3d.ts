import type { Vec3 } from "./classes/vec3.js";
import type { Vec3DLike } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Multiplies two 3D vectors component-wise (`a * b`).
 * @param a - First vector.
 * @param b - Second vector.
 * @returns A new `Vec3` containing the component-wise product.
 */
export function multiply3D(a: Vec3DLike, b: Vec3DLike): Vec3;
/**
 * Multiplies two 3D vectors component-wise (`a * b`) and writes the result into `out`.
 * @param a - First vector.
 * @param b - Second vector.
 * @param out - Target vector to receive the product.
 * @returns The `out` vector.
 */
export function multiply3D<TOut extends Vec3DLike>(a: Vec3DLike, b: Vec3DLike, out: TOut): TOut;
export function multiply3D<TOut extends Vec3DLike>(a: Vec3DLike, b: Vec3DLike, out?: TOut): Vec3 | TOut {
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
  return write3D(ax * bx, ay * by, az * bz, out);
}
