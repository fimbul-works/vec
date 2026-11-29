import type { Vec2DLike } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Copies the components of `source` into `target`.
 * @param target - Destination vector to mutate.
 * @param source - Source vector to copy from.
 * @returns The `target` vector.
 */
export function copy2D<TOut extends Vec2DLike>(target: TOut, source: Vec2DLike): TOut {
  let sx: number;
  let sy: number;
  if ("x" in source) {
    ({ x: sx, y: sy } = source);
  } else {
    sx = source[0];
    sy = source[1];
  }
  return write2D(sx, sy, target);
}
