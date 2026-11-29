import type { Vec4 } from "./classes/vec4.js";
import type { Vec4DLike } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Normalizes a 4D vector to unit length (returns `(0, 0, 0, 0)` for a zero vector).
 * @param v - Input vector.
 * @returns A new `Vec4` containing the normalized vector.
 */
export function normalize4D(v: Vec4DLike): Vec4;
/**
 * Normalizes a 4D vector to unit length and writes the result into `out`.
 * @param v - Input vector.
 * @param out - Target vector to receive the normalized vector.
 * @returns The `out` vector.
 */
export function normalize4D<TOut extends Vec4DLike>(v: Vec4DLike, out: TOut): TOut;
export function normalize4D<TOut extends Vec4DLike>(v: Vec4DLike, out?: TOut): Vec4 | TOut {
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
  const m = Math.sqrt(vx * vx + vy * vy + vz * vz + vw * vw);
  return m === 0 ? write4D(0, 0, 0, 0, out) : write4D(vx / m, vy / m, vz / m, vw / m, out);
}
