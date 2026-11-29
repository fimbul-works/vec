import type { Vec2 } from "./classes/vec2.js";
import type { Vec2DLike } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Sets the magnitude (length) of a 2D vector while maintaining its direction.
 * @param v - Input vector.
 * @param newMag - Target magnitude.
 * @returns A new `Vec2` with the adjusted magnitude.
 */
export function setMagnitude2D(v: Vec2DLike, newMag: number): Vec2;
/**
 * Sets the magnitude (length) of a 2D vector while maintaining its direction, writing into `out`.
 * @param v - Input vector.
 * @param newMag - Target magnitude.
 * @param out - Target vector to receive the result.
 * @returns The `out` vector.
 */
export function setMagnitude2D<TOut extends Vec2DLike>(v: Vec2DLike, newMag: number, out: TOut): TOut;
export function setMagnitude2D<TOut extends Vec2DLike>(v: Vec2DLike, newMag: number, out?: TOut): Vec2 | TOut {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  const m = Math.sqrt(vx * vx + vy * vy);
  if (m === 0) {
    return write2D(0, 0, out);
  }
  const f = newMag / m;
  return write2D(vx * f, vy * f, out);
}
