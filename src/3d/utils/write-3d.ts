import { isConstructor, isUndef } from "@fimbul-works/hvat";
import { SET_3D } from "../../constants.js";
import { Vec3 } from "../classes/vec3.js";
import type { Settable3D, Vec3DLike, Vec3Like } from "../types.js";

let vec3Constructor: (new (x: number, y: number, z: number) => Vec3Like) | undefined;

/**
 * Sets the default constructor used by 3D operations that allocate a vector.
 * @param newVec3 - Constructor that accepts the Cartesian components in order.
 * @throws {Error} If the supplied value is not a constructor.
 */
export function setVec3Constructor(newVec3: new (x: number, y: number, z: number) => Vec3Like) {
  if (!isConstructor(newVec3)) throw new Error("Not a constructor");
  vec3Constructor = newVec3;
}

/**
 * Allocates a vector with the supplied Cartesian components.
 * @param x - The x-component to write.
 * @param y - The y-component to write.
 * @param z - The z-component to write.
 * @returns A new vector from the configured constructor.
 */
export function write3D(x: number, y: number, z: number): Vec3Like;
/**
 * Assigns the Cartesian components to the supplied destination.
 * @param x - X-component value to write.
 * @param y - Y-component value to write.
 * @param z - Z-component value to write.
 * @param out - Destination to receive the components.
 * @returns The supplied destination.
 */
export function write3D<TOut extends Vec3DLike>(x: number, y: number, z: number, out: TOut): TOut;
/**
 * Writes the Cartesian components into the supplied destination or allocates a vector.
 * @param x - X-component value to write.
 * @param y - Y-component value to write.
 * @param z - Z-component value to write.
 * @param out - Optional destination to receive the components.
 * @returns The destination when supplied, or a new vector from the configured constructor.
 */
export function write3D<TOut extends Vec3DLike>(x: number, y: number, z: number, out?: TOut): Vec3Like | TOut;
/**
 * Writes the Cartesian components into the supplied destination or allocates a vector.
 * @param x - X-component value to write.
 * @param y - Y-component value to write.
 * @param z - Z-component value to write.
 * @param out - Optional destination to receive the components.
 * @returns The destination when supplied, or a new vector from the configured constructor.
 */
export function write3D<TOut extends Vec3DLike>(x: number, y: number, z: number, out?: TOut): Vec3Like | TOut {
  if (isUndef(out)) {
    // Resolve the default lazily because Vec3 imports an operation that uses this writer.
    return new (vec3Constructor ?? Vec3)(x, y, z);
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
