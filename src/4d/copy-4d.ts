import type { Vec4DLike } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Copies the components of `source` into `target`.
 * @param target - Destination vector to mutate.
 * @param source - Source vector to copy from.
 * @returns The `target` vector.
 */
export function copy4D<TOut extends Vec4DLike>(target: TOut, source: Vec4DLike): TOut {
  let sx: number;
  let sy: number;
  let sz: number;
  let sw: number;
  if ("x" in source) {
    ({ x: sx, y: sy, z: sz, w: sw } = source);
  } else {
    sx = source[0];
    sy = source[1];
    sz = source[2];
    sw = source[3];
  }
  return write4D(sx, sy, sz, sw, target);
}
