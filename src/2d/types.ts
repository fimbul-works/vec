import { SET_2D } from "../constants.js";
import type { XYObject } from "../types.js";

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
  r: number;
  g: number;
  rg: ArrayVector2D;
  s: number;
  t: number;
  st: ArrayVector2D;
  magnitude: number;
  readonly magnitudeSq: number;
  angleX: number;
  angleY: number;
  apply<TArgs extends unknown[]>(
    fn: (v: this, ...args: [...TArgs, out: this]) => Vec2DLike,
    ...args: NoInfer<TArgs>
  ): this;
  [Symbol.iterator](): IterableIterator<number>;
  toString(): string;
  toObject(): XYObject;
  toJSON(): XYObject;
}

/**
 * Internal interface for containers supporting atomic 2D component assignment.
 */
export interface Settable2D {
  [SET_2D](x: number, y: number): void;
}
