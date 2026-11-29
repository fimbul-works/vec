import type { Vec3DLike } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Copies the components of `source` into `target`.
 * @param target - Destination vector to mutate.
 * @param source - Source vector to copy from.
 * @returns The `target` vector.
 */
export function copy3D<TOut extends Vec3DLike>(target: TOut, source: Vec3DLike): TOut {
  let sx: number;
  let sy: number;
  let sz: number;
  if ("x" in source) {
    ({ x: sx, y: sy, z: sz } = source);
  } else {
    sx = source[0];
    sy = source[1];
    sz = source[2];
  }
  return write3D(sx, sy, sz, target);
}
