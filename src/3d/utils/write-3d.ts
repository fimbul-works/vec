import { isUndef } from "@fimbul-works/hvat";
import { SET_3D } from "../../constants.js";
import { Vec3 } from "../classes/vec3.js";
import type { Settable3D, Vec3DLike } from "../types.js";

/**
 * Writes `(x, y, z)` into `out`, or allocates a new {@link Vec3} when `out` is omitted.
 * @param x - The x-component to write.
 * @param y - The y-component to write.
 * @param z - The z-component to write.
 * @returns A new {@link Vec3} instance when `out` is omitted, or `out` itself when provided.
 */
export function write3D(x: number, y: number, z: number): Vec3;
export function write3D<TOut extends Vec3DLike>(x: number, y: number, z: number, out: TOut): TOut;
export function write3D<TOut extends Vec3DLike>(x: number, y: number, z: number, out?: TOut): Vec3 | TOut;
export function write3D<TOut extends Vec3DLike>(x: number, y: number, z: number, out?: TOut): Vec3 | TOut {
  if (isUndef(out)) {
    return new Vec3(x, y, z);
  }
  if ("x" in out) {
    if (SET_3D in out) {
      (out as Settable3D)[SET_3D](x, y, z);
    } else {
      out.x = x;
      out.y = y;
      out.z = z;
    }
  } else {
    out[0] = x;
    out[1] = y;
    out[2] = z;
  }
  return out;
}
