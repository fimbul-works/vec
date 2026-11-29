import { isUndef } from "@fimbul-works/hvat";
import { SET_2D } from "../../constants.js";
import { Vec2 } from "../classes/vec2.js";
import type { Settable2D, Vec2DLike } from "../types.js";

/**
 * Writes `(x, y)` into `out`, or allocates a new {@link Vec2} when `out` is omitted.
 * @param x - The x-component to write.
 * @param y - The y-component to write.
 * @returns A new {@link Vec2} instance when `out` is omitted, or `out` itself when provided.
 */
export function write2D(x: number, y: number): Vec2;
export function write2D<TOut extends Vec2DLike>(x: number, y: number, out: TOut): TOut;
export function write2D<TOut extends Vec2DLike>(x: number, y: number, out?: TOut): Vec2 | TOut;
export function write2D<TOut extends Vec2DLike>(x: number, y: number, out?: TOut): Vec2 | TOut {
  if (isUndef(out)) {
    return new Vec2(x, y);
  }
  if ("x" in out) {
    if (SET_2D in out) {
      (out as Settable2D)[SET_2D](x, y);
    } else {
      out.x = x;
      out.y = y;
    }
  } else {
    out[0] = x;
    out[1] = y;
  }
  return out;
}
