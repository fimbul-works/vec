import type { Vec4DLike, Vec4Like } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Creates a 4D vector with all components set to `1`.
 * @returns A new `Vec4Like` initialized to `(1, 1, 1, 1)`.
 */
export function one4D(): Vec4Like;
/**
 * Sets all components of `out` to `1`.
 * @param out - Target vector to fill with `1`.
 * @returns The `out` vector.
 */
export function one4D<TOut extends Vec4DLike>(out: TOut): TOut;
/**
 * Produces a 4D vector with all components set to `1`.
 * @param out - Optional target vector to fill with `1`.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function one4D<TOut extends Vec4DLike>(out?: TOut): Vec4Like | TOut {
  return write4D(1, 1, 1, 1, out);
}
