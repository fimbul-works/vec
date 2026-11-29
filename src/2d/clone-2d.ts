import type { Vec2 } from "./classes/vec2.js";
import type { Vec2DLike } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Clones a 2D vector into a new `Vec2` instance.
 * @param v - Vector to clone.
 * @returns A new `Vec2` with the same components.
 */
export function clone2D(v: Vec2DLike): Vec2;
/**
 * Copies the components of `v` into `out`.
 * @param v - Vector to clone.
 * @param out - Target vector to receive the cloned components.
 * @returns The `out` vector.
 */
export function clone2D<TOut extends Vec2DLike>(v: Vec2DLike, out: TOut): TOut;
export function clone2D<TOut extends Vec2DLike>(v: Vec2DLike, out?: TOut): Vec2 | TOut {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  return write2D(vx, vy, out);
}
