import type { Vec4DLike, Vec4Like } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Scales a 4D vector by a scalar value.
 * @param v - Input vector.
 * @param scalar - Scalar multiplier.
 * @returns A new `Vec4Like` containing the scaled vector.
 */
export function scale4D(v: Vec4DLike, scalar: number): Vec4Like;
/**
 * Scales a 4D vector by a scalar value and writes the result into `out`.
 * @param v - Input vector.
 * @param scalar - Scalar multiplier.
 * @param out - Target vector to receive the scaled vector.
 * @returns The `out` vector.
 */
export function scale4D<TOut extends Vec4DLike>(v: Vec4DLike, scalar: number, out: TOut): TOut;
/**
 * Scales a 4D vector by a scalar value.
 * @param v - Input vector.
 * @param scalar - Scalar multiplier.
 * @param out - Optional target vector to receive the scaled vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function scale4D<TOut extends Vec4DLike>(v: Vec4DLike, scalar: number, out?: TOut): Vec4Like | TOut {
  let vx: number;
  let vy: number;
  let vz: number;
  let vw: number;
  if ("x" in v) {
    ({ x: vx, y: vy, z: vz, w: vw } = v);
  } else {
    vx = v[0];
    vy = v[1];
    vz = v[2];
    vw = v[3];
  }
  return write4D(vx * scalar, vy * scalar, vz * scalar, vw * scalar, out);
}
