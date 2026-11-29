import type { Vec4 } from "./classes/vec4.js";
import type { Vec4DLike } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Negates a 4D vector (`-v`).
 * @param v - Input vector.
 * @returns A new `Vec4` containing the negated vector.
 */
export function negate4D(v: Vec4DLike): Vec4;
/**
 * Negates a 4D vector (`-v`) and writes the result into `out`.
 * @param v - Input vector.
 * @param out - Target vector to receive the negated vector.
 * @returns The `out` vector.
 */
export function negate4D<TOut extends Vec4DLike>(v: Vec4DLike, out: TOut): TOut;
export function negate4D<TOut extends Vec4DLike>(v: Vec4DLike, out?: TOut): Vec4 | TOut {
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
