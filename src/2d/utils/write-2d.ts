import { isConstructor, isUndef } from "@fimbul-works/hvat";
import { SET_2D } from "../../constants.js";
import { Vec2 } from "../classes/vec2.js";
import type { Settable2D, Vec2DLike, Vec2Like } from "../types.js";

let vec2Constructor: (new (x: number, y: number) => Vec2Like) | undefined;

/**
 * Sets the default constructor used by 2D operations that allocate a vector.
 * @param newVec2 - Constructor that accepts the Cartesian components in order.
 * @throws {Error} If the supplied value is not a constructor.
 */
export function setVec2Constructor(newVec2: new (x: number, y: number) => Vec2Like) {
  if (!isConstructor(newVec2)) throw new Error("Not a constructor");
  vec2Constructor = newVec2;
}

/**
 * Allocates a vector with the supplied Cartesian components.
 * @param x - The x-component to write.
 * @param y - The y-component to write.
 * @returns A new vector from the configured constructor.
 */
export function write2D(x: number, y: number): Vec2Like;
/**
 * Assigns the Cartesian components to the supplied destination.
 * @param x - X-component value to write.
 * @param y - Y-component value to write.
 * @param out - Destination to receive the components.
 * @returns The supplied destination.
 */
export function write2D<TOut extends Vec2DLike>(x: number, y: number, out: TOut): TOut;
/**
 * Writes the Cartesian components into the supplied destination or allocates a vector.
 * @param x - X-component value to write.
 * @param y - Y-component value to write.
 * @param out - Optional destination to receive the components.
 * @returns The destination when supplied, or a new vector from the configured constructor.
 */
export function write2D<TOut extends Vec2DLike>(x: number, y: number, out?: TOut): Vec2Like | TOut;
/**
 * Writes the Cartesian components into the supplied destination or allocates a vector.
 * @param x - X-component value to write.
 * @param y - Y-component value to write.
 * @param out - Optional destination to receive the components.
 * @returns The destination when supplied, or a new vector from the configured constructor.
 */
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
