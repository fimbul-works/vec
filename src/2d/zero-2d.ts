import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Creates a zero 2D vector `(0, 0)`.
 * @returns A new `Vec2Like` initialized to `(0, 0)`.
 */
export function zero2D(): Vec2Like;
/**
 * Sets `out` to the zero vector `(0, 0)`.
 * @param out - Target vector to zero out.
 * @returns The `out` vector.
 */
export function zero2D<TOut extends Vec2DLike>(out: TOut): TOut;
/**
 * Produces a zero 2D vector `(0, 0)`.
 * @param out - Optional target vector to zero out.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function zero2D<TOut extends Vec2DLike>(out?: TOut): Vec2Like | TOut {
  return write2D(0, 0, out);
}
