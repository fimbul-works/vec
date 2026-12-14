import type { Vec4DLike, Vec4Like } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Creates a zero 4D vector `(0, 0, 0, 0)`.
 * @returns A new `Vec4Like` initialized to `(0, 0, 0, 0)`.
 */
export function zero4D(): Vec4Like;
/**
 * Sets `out` to the zero vector `(0, 0, 0, 0)`.
 * @param out - Target vector to zero out.
 * @returns The `out` vector.
 */
export function zero4D<TOut extends Vec4DLike>(out: TOut): TOut;
/**
 * Produces a zero 4D vector `(0, 0, 0, 0)`.
 * @param out - Optional target vector to zero out.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function zero4D<TOut extends Vec4DLike>(out?: TOut): Vec4Like | TOut {
  return write4D(0, 0, 0, 0, out);
}
