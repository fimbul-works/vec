import type { Vec2 } from "./classes/vec2.js";
import type { Vec2DLike } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Creates a 2D vector with all components set to `1`.
 * @returns A new `Vec2` initialized to `(1, 1)`.
 */
export function one2D(): Vec2;
/**
 * Sets all components of `out` to `1`.
 * @param out - Target vector to fill with `1`.
 * @returns The `out` vector.
 */
export function one2D<TOut extends Vec2DLike>(out: TOut): TOut;
export function one2D<TOut extends Vec2DLike>(out?: TOut): Vec2 | TOut {
  return write2D(1, 1, out);
}
