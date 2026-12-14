import { SET_2D } from "../constants.js";

/**
 * 2D vector with x and y components.
 */
export interface XYObject {
  x: number;
  y: number;
}

/**
 * 2D vector as a 2-element tuple.
 */
export type ArrayVector2D = [number, number];

/**
 * 2D vector backed by a floating-point TypedArray.
 */
export type TypedArray2D = Float32Array | Float64Array;

/**
 * Any 2D vector-like representation accepted by 2D vector operations.
 */
export type Vec2DLike = XYObject | ArrayVector2D | TypedArray2D;

/**
 * Function signature for a 2D vector operation compatible with `.apply()`.
 * @typeParam TSelf - Vector representation used for both the input and destination.
 * @typeParam TArgs - Additional operation arguments supplied between the input and destination.
 */
export type Vec2Operation<TSelf extends Vec2DLike, TArgs extends unknown[] = any[]> = (
  v: TSelf,
  ...args: [...TArgs, out: TSelf]
) => Vec2DLike;

/**
 * Common interface for 2D vector container classes.
 */
export interface Vec2Like extends XYObject {
  xy: ArrayVector2D;
  magnitude: number;
  /**
   * Applies a vector operation using this vector as both the input and destination.
   * @param fn - Operation to run with this vector as its first and last arguments.
   * @param args - Additional arguments passed between the input and destination.
   * @returns This vector for chaining.
   */
  apply<TArgs extends unknown[]>(
    fn: (v: this, ...args: [...TArgs, out: this]) => Vec2DLike,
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
  toObject(): XYObject;
  /**
   * Provides a JSON-friendly snapshot of the vector.
   * @returns A plain object with the Cartesian component values.
   */
  toJSON(): XYObject;
}

/**
 * Common interface for 2D GL-style vector container classes.
 */
export interface GLVec2Like extends Vec2Like {
  r: number;
  g: number;
  rg: ArrayVector2D;
  s: number;
  t: number;
  st: ArrayVector2D;
}

/**
 * Internal interface for containers supporting atomic 2D component assignment.
 */
export interface Settable2D {
  /**
   * Assigns all Cartesian components as one update.
   * @param x - New x-component value.
   * @param y - New y-component value.
   */
  [SET_2D](x: number, y: number): void;
}
