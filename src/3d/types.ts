import { SET_3D } from "../constants.js";

/**
 * 3D vector with x, y, and z components.
 */
export interface XYZObject {
  x: number;
  y: number;
  z: number;
}

/**
 * 3D vector as a 3-element tuple.
 */
export type ArrayVector3D = [number, number, number];

/**
 * 3D vector backed by a floating-point TypedArray.
 */
export type TypedArray3D = Float32Array | Float64Array;

/**
 * Any 3D vector-like representation accepted by 3D vector operations.
 */
export type Vec3DLike = XYZObject | ArrayVector3D | TypedArray3D;

/**
 * Function signature for a 3D vector operation compatible with `.apply()`.
 * @typeParam TSelf - Vector representation used for both the input and destination.
 * @typeParam TArgs - Additional operation arguments supplied between the input and destination.
 */
export type Vec3Operation<TSelf extends Vec3DLike, TArgs extends unknown[] = any[]> = (
  v: TSelf,
  ...args: [...TArgs, out: TSelf]
) => Vec3DLike;

/**
 * Interface for 3D vector class.
 */
export interface Vec3Like extends XYZObject {
  xyz: ArrayVector3D;
  magnitude: number;
  /**
   * Applies a vector operation using this vector as both the input and destination.
   * @param fn - Operation to run with this vector as its first and last arguments.
   * @param args - Additional arguments passed between the input and destination.
   * @returns This vector for chaining.
   */
  apply<TArgs extends unknown[]>(
    fn: (v: this, ...args: [...TArgs, out: this]) => Vec3DLike,
    ...args: NoInfer<TArgs>
  ): this;
  /**
   * Iterates over the components in canonical order.
   * @returns An iterator over the component values.
   */
  [Symbol.iterator](): IterableIterator<number>;
  /**
   * Formats the vector for display.
   * @returns A string representation containing the component values.
   */
  toString(): string;
  /**
   * Copies the Cartesian components into a plain object.
   * @returns A new object with the component values.
   */
  toObject(): XYZObject;
  /**
   * Provides a JSON-friendly snapshot of the vector.
   * @returns A plain object with the Cartesian component values.
   */
  toJSON(): XYZObject;
}

/**
 * Interface for a GLSL-style 3D vector class.
 */
export interface GLVec3Like extends Vec3Like {
  xyz: ArrayVector3D;
  r: number;
  g: number;
  b: number;
  rgb: ArrayVector3D;
  s: number;
  t: number;
  p: number;
  stp: ArrayVector3D;
}

/**
 * Internal interface for containers supporting atomic 3D component assignment.
 */
export interface Settable3D {
  /**
   * Assigns all Cartesian components as one update.
   * @param x - New x-component value.
   * @param y - New y-component value.
   * @param z - New z-component value.
   */
  [SET_3D](x: number, y: number, z: number): void;
}
