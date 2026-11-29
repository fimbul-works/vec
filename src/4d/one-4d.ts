import type { Vec4 } from "./classes/vec4.js";
import type { Vec4DLike } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Creates a 4D vector with all components set to `1`.
 * @returns A new `Vec4` initialized to `(1, 1, 1, 1)`.
 */
export function one4D(): Vec4;
/**
 * Sets all components of `out` to `1`.
 * @param out - Target vector to fill with `1`.
 * @returns The `out` vector.
 */
export function one4D<TOut extends Vec4DLike>(out: TOut): TOut;
export function one4D<TOut extends Vec4DLike>(out?: TOut): Vec4 | TOut {
  return write4D(1, 1, 1, 1, out);
}
