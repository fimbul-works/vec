import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Creates a 2D vector with all components set to `1`.
 * @returns A new `Vec2Like` initialized to `(1, 1)`.
 */
export function one2D(): Vec2Like;
/**
 * Sets all components of `out` to `1`.
 * @param out - Target vector to fill with `1`.
 * @returns The `out` vector.
 */
export function one2D<TOut extends Vec2DLike>(out: TOut): TOut;
/**
 * Produces a 2D vector with all components set to `1`.
 * @param out - Optional target vector to fill with `1`.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function one2D<TOut extends Vec2DLike>(out?: TOut): Vec2Like | TOut {
  return write2D(1, 1, out);
}
