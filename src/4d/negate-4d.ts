import type { Vec4DLike, Vec4Like } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Negates a 4D vector (`-v`).
 * @param v - Input vector.
 * @returns A new `Vec4Like` containing the negated vector.
 */
export function negate4D(v: Vec4DLike): Vec4Like;
/**
 * Negates a 4D vector (`-v`) and writes the result into `out`.
 * @param v - Input vector.
 * @param out - Target vector to receive the negated vector.
 * @returns The `out` vector.
 */
export function negate4D<TOut extends Vec4DLike>(v: Vec4DLike, out: TOut): TOut;
/**
 * Negates a 4D vector (`-v`).
 * @param v - Input vector.
 * @param out - Optional target vector to receive the negated vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function negate4D<TOut extends Vec4DLike>(v: Vec4DLike, out?: TOut): Vec4Like | TOut {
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
  return write4D(-vx, -vy, -vz, -vw, out);
}
