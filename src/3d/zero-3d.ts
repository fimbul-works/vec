import type { Vec3 } from "./classes/vec3.js";
import type { Vec3DLike } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Creates a zero 3D vector `(0, 0, 0)`.
 * @returns A new `Vec3` initialized to `(0, 0, 0)`.
 */
export function zero3D(): Vec3;
/**
 * Sets `out` to the zero vector `(0, 0, 0)`.
 * @param out - Target vector to zero out.
 * @returns The `out` vector.
 */
export function zero3D<TOut extends Vec3DLike>(out: TOut): TOut;
export function zero3D<TOut extends Vec3DLike>(out?: TOut): Vec3 | TOut {
  return write3D(0, 0, 0, out);
}
