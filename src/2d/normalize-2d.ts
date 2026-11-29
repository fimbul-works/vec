import type { Vec2 } from "./classes/vec2.js";
import type { Vec2DLike } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Normalizes a 2D vector to unit length (returns `(0, 0)` for a zero vector).
 * @param v - Input vector.
 * @returns A new `Vec2` containing the normalized vector.
 */
export function normalize2D(v: Vec2DLike): Vec2;
/**
 * Normalizes a 2D vector to unit length and writes the result into `out`.
 * @param v - Input vector.
 * @param out - Target vector to receive the normalized vector.
 * @returns The `out` vector.
 */
export function normalize2D<TOut extends Vec2DLike>(v: Vec2DLike, out: TOut): TOut;
export function normalize2D<TOut extends Vec2DLike>(v: Vec2DLike, out?: TOut): Vec2 | TOut {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  const m = Math.sqrt(vx * vx + vy * vy);
  return m === 0 ? write2D(0, 0, out) : write2D(vx / m, vy / m, out);
}
