import type { Vec2 } from "./classes/vec2.js";
import type { Vec2DLike } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Rotates a 2D vector 90 degrees counter-clockwise (`(-y, x)`).
 * @param v - Input vector.
 * @returns A new `Vec2` rotated 90 degrees to the left.
 */
export function turnLeft2D(v: Vec2DLike): Vec2;
/**
 * Rotates a 2D vector 90 degrees counter-clockwise (`(-y, x)`) and writes the result into `out`.
 * @param v - Input vector.
 * @param out - Target vector to receive the rotated vector.
 * @returns The `out` vector.
 */
export function turnLeft2D<TOut extends Vec2DLike>(v: Vec2DLike, out: TOut): TOut;
export function turnLeft2D<TOut extends Vec2DLike>(v: Vec2DLike, out?: TOut): Vec2 | TOut {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  return write2D(-vy, vx, out);
}
