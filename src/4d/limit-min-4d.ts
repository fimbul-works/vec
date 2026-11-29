import type { Vec4 } from "./classes/vec4.js";
import type { Vec4DLike } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Limits the minimum magnitude of a 4D vector.
 * @param v - Input vector.
 * @param min - Minimum allowed magnitude.
 * @returns A new `Vec4` containing the limited vector.
 */
export function limitMin4D(v: Vec4DLike, min: number): Vec4;
/**
 * Limits the minimum magnitude of a 4D vector and writes the result into `out`.
 * @param v - Input vector.
 * @param min - Minimum allowed magnitude.
 * @param out - Target vector to receive the limited vector.
 * @returns The `out` vector.
 */
export function limitMin4D<TOut extends Vec4DLike>(v: Vec4DLike, min: number, out: TOut): TOut;
export function limitMin4D<TOut extends Vec4DLike>(v: Vec4DLike, min: number, out?: TOut): Vec4 | TOut {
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
  if (m < min && m > 0) {
    const f = min / m;
    return write4D(vx * f, vy * f, vz * f, vw * f, out);
  }
  return write4D(vx, vy, vz, vw, out);
}
