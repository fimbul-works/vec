import { isConstructor, isUndef } from "@fimbul-works/hvat";
import { SET_4D } from "../../constants.js";
import { Vec4 } from "../classes/vec4.js";
import type { Settable4D, Vec4DLike, Vec4Like } from "../types.js";

let vec4Constructor: (new (x: number, y: number, z: number, w: number) => Vec4Like) | undefined;

/**
 * Sets the default constructor used by 4D operations that allocate a vector.
 * @param newVec4 - Constructor that accepts the Cartesian components in order.
 * @throws {Error} If the supplied value is not a constructor.
 */
export function setVec4Constructor(newVec4: new (x: number, y: number, z: number, w: number) => Vec4Like) {
  if (!isConstructor(newVec4)) throw new Error("Not a constructor");
  vec4Constructor = newVec4;
}

/**
 * Allocates a vector with the supplied Cartesian components.
 * @param x - The x-component to write.
 * @param y - The y-component to write.
 * @param z - The z-component to write.
 * @param w - The w-component to write.
 * @returns A new vector from the configured constructor.
 */
export function write4D(x: number, y: number, z: number, w: number): Vec4Like;
/**
 * Assigns the Cartesian components to the supplied destination.
 * @param x - X-component value to write.
 * @param y - Y-component value to write.
 * @param z - Z-component value to write.
 * @param w - W-component value to write.
 * @param out - Destination to receive the components.
 * @returns The supplied destination.
 */
export function write4D<TOut extends Vec4DLike>(x: number, y: number, z: number, w: number, out: TOut): TOut;
/**
 * Writes the Cartesian components into the supplied destination or allocates a vector.
 * @param x - X-component value to write.
 * @param y - Y-component value to write.
 * @param z - Z-component value to write.
 * @param w - W-component value to write.
 * @param out - Optional destination to receive the components.
 * @returns The destination when supplied, or a new vector from the configured constructor.
 */
export function write4D<TOut extends Vec4DLike>(
  x: number,
  y: number,
  z: number,
  w: number,
  out?: TOut,
): Vec4Like | TOut;
/**
 * Writes the Cartesian components into the supplied destination or allocates a vector.
 * @param x - X-component value to write.
 * @param y - Y-component value to write.
 * @param z - Z-component value to write.
 * @param w - W-component value to write.
 * @param out - Optional destination to receive the components.
 * @returns The destination when supplied, or a new vector from the configured constructor.
 */
export function write4D<TOut extends Vec4DLike>(
  x: number,
  y: number,
  z: number,
  w: number,
  out?: TOut,
): Vec4Like | TOut {
  if (isUndef(out)) {
    // Resolve the default lazily because Vec4 imports an operation that uses this writer.
    return new (vec4Constructor ?? Vec4)(x, y, z, w);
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
