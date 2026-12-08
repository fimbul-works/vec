import { isConstructor, isUndef } from "@fimbul-works/hvat";
import { SET_2D } from "../../constants.js";
import { Vec2 } from "../classes/vec2.js";
import type { Settable2D, Vec2DLike, Vec2Like } from "../types.js";

let vec2Constructor: (new (x: number, y: number) => Vec2Like) | undefined;

/**
 * Set a new constructor when creating new 2D vectors.
 * @param newVec2 - 2D vector class constructor.
 */
export function setVec2Constructor(newVec2: new (x: number, y: number) => Vec2Like) {
  if (!isConstructor(newVec2)) throw new Error("Not a constructor");
  vec2Constructor = newVec2;
}

/**
 * Writes `(x, y)` into `out`, or allocates a new {@link Vec2Like} when `out` is omitted.
 * @param x - The x-component to write.
 * @param y - The y-component to write.
 * @returns A new {@link Vec2Like} instance when `out` is omitted, or `out` itself when provided.
 */
export function write2D(x: number, y: number): Vec2Like;
export function write2D<TOut extends Vec2DLike>(x: number, y: number, out: TOut): TOut;
export function write2D<TOut extends Vec2DLike>(x: number, y: number, out?: TOut): Vec2Like | TOut;
export function write2D<TOut extends Vec2DLike>(x: number, y: number, out?: TOut): Vec2Like | TOut {
  if (isUndef(out)) {
    // Resolve the default lazily because Vec2 imports an operation that uses this writer.
    return new (vec2Constructor ?? Vec2)(x, y);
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
