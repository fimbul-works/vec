import { isUndef } from "@fimbul-works/hvat";
import { SET_4D } from "../../constants.js";
import { Vec4 } from "../classes/vec4.js";
import type { Settable4D, Vec4DLike } from "../types.js";

/**
 * Writes `(x, y, z, w)` into `out`, or allocates a new {@link Vec4} when `out` is omitted.
 * @param x - The x-component to write.
 * @param y - The y-component to write.
 * @param z - The z-component to write.
 * @param w - The w-component to write.
 * @returns A new {@link Vec4} instance when `out` is omitted, or `out` itself when provided.
 */
export function write4D(x: number, y: number, z: number, w: number): Vec4;
export function write4D<TOut extends Vec4DLike>(x: number, y: number, z: number, w: number, out: TOut): TOut;
export function write4D<TOut extends Vec4DLike>(x: number, y: number, z: number, w: number, out?: TOut): Vec4 | TOut;
export function write4D<TOut extends Vec4DLike>(x: number, y: number, z: number, w: number, out?: TOut): Vec4 | TOut {
  if (isUndef(out)) {
    return new Vec4(x, y, z, w);
  }
  if ("x" in out) {
    if (SET_4D in out) {
      (out as Settable4D)[SET_4D](x, y, z, w);
    } else {
      out.x = x;
      out.y = y;
      out.z = z;
      out.w = w;
    }
  } else {
    out[0] = x;
    out[1] = y;
    out[2] = z;
    out[3] = w;
  }
  return out;
}
