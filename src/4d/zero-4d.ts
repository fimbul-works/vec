import type { Vec4 } from "./classes/vec4.js";
import type { Vec4DLike } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Creates a zero 4D vector `(0, 0, 0, 0)`.
 * @returns A new `Vec4` initialized to `(0, 0, 0, 0)`.
 */
export function zero4D(): Vec4;
/**
 * Sets `out` to the zero vector `(0, 0, 0, 0)`.
 * @param out - Target vector to zero out.
 * @returns The `out` vector.
 */
export function zero4D<TOut extends Vec4DLike>(out: TOut): TOut;
export function zero4D<TOut extends Vec4DLike>(out?: TOut): Vec4 | TOut {
  return write4D(0, 0, 0, 0, out);
}
