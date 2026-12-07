import { SET_4D } from "../constants.js";

/**
 * 4D vector with x, y, z, and w components.
 */
export interface XYZWObject {
  x: number;
  y: number;
  z: number;
  w: number;
}

/**
 * 4D vector as a 4-element tuple.
 */
export type ArrayVector4D = [number, number, number, number];

/**
 * 4D vector backed by a floating-point TypedArray.
 */
export type TypedArray4D = Float32Array | Float64Array;

/**
 * Any 4D vector-like representation accepted by 4D vector operations.
 */
export type Vec4DLike = XYZWObject | ArrayVector4D | TypedArray4D;

/**
 * Function signature for a 4D vector operation compatible with `.apply()`.
 */
export type Vec4Operation<TSelf extends Vec4DLike, TArgs extends unknown[] = any[]> = (
  v: TSelf,
  ...args: [...TArgs, out: TSelf]
) => Vec4DLike;

/**
 * Common interface for 4D vector container classes.
 */
export interface Vec4Like extends XYZWObject {
  xyzw: ArrayVector4D;
  magnitude: number;
  apply<TArgs extends unknown[]>(
    fn: (v: this, ...args: [...TArgs, out: this]) => Vec4DLike,
    ...args: NoInfer<TArgs>
  ): this;
  [Symbol.iterator](): IterableIterator<number>;
  toString(): string;
  toObject(): XYZWObject;
  toJSON(): XYZWObject;
}

/**
 * Common interface for 4D vector container classes.
 */
export interface GLVec4Like extends Vec4Like {
  xyzw: ArrayVector4D;
  r: number;
  g: number;
  b: number;
  a: number;
  rgba: ArrayVector4D;
  s: number;
  t: number;
  p: number;
  q: number;
  stpq: ArrayVector4D;
}

/**
 * Internal interface for containers supporting atomic 4D component assignment.
 */
export interface Settable4D {
  [SET_4D](x: number, y: number, z: number, w: number): void;
}
