import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Creates a zero 3D vector `(0, 0, 0)`.
 * @returns A new `Vec3Like` initialized to `(0, 0, 0)`.
 */
export function zero3D(): Vec3Like;
/**
 * Sets `out` to the zero vector `(0, 0, 0)`.
 * @param out - Target vector to zero out.
 * @returns The `out` vector.
 */
export function zero3D<TOut extends Vec3DLike>(out: TOut): TOut;
export function zero3D<TOut extends Vec3DLike>(out?: TOut): Vec3Like | TOut {
  return write3D(0, 0, 0, out);
}
