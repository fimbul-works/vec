import type { Vec2 } from "./classes/vec2.js";
import type { Vec2DLike } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Creates a zero 2D vector `(0, 0)`.
 * @returns A new `Vec2` initialized to `(0, 0)`.
 */
export function zero2D(): Vec2;
/**
 * Sets `out` to the zero vector `(0, 0)`.
 * @param out - Target vector to zero out.
 * @returns The `out` vector.
 */
export function zero2D<TOut extends Vec2DLike>(out: TOut): TOut;
export function zero2D<TOut extends Vec2DLike>(out?: TOut): Vec2 | TOut {
  return write2D(0, 0, out);
}
