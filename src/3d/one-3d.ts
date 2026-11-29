import type { Vec3 } from "./classes/vec3.js";
import type { Vec3DLike } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Creates a 3D vector with all components set to `1`.
 * @returns A new `Vec3` initialized to `(1, 1, 1)`.
 */
export function one3D(): Vec3;
/**
 * Sets all components of `out` to `1`.
 * @param out - Target vector to fill with `1`.
 * @returns The `out` vector.
 */
export function one3D<TOut extends Vec3DLike>(out: TOut): TOut;
export function one3D<TOut extends Vec3DLike>(out?: TOut): Vec3 | TOut {
  return write3D(1, 1, 1, out);
}
