import { SET_3D } from "../constants.js";
import type { XYZObject } from "../types.js";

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
 */
export type Vec3Operation<TSelf extends Vec3DLike, TArgs extends unknown[] = any[]> = (
  v: TSelf,
  ...args: [...TArgs, out: TSelf]
) => Vec3DLike;

/**
 * Common interface for 3D vector container classes.
 */
export interface Vec3Like extends XYZObject {
  xyz: ArrayVector3D;
  r: number;
  g: number;
  b: number;
  rgb: ArrayVector3D;
  s: number;
  t: number;
  p: number;
  stp: ArrayVector3D;
  magnitude: number;
  readonly magnitudeSq: number;
  readonly angleX: number;
  readonly angleY: number;
  readonly angleZ: number;
  apply<TArgs extends unknown[]>(
    fn: (v: this, ...args: [...TArgs, out: this]) => Vec3DLike,
    ...args: NoInfer<TArgs>
  ): this;
  [Symbol.iterator](): IterableIterator<number>;
  toString(): string;
  toObject(): XYZObject;
  toJSON(): XYZObject;
}

/**
 * Internal interface for containers supporting atomic 3D component assignment.
 */
export interface Settable3D {
  [SET_3D](x: number, y: number, z: number): void;
}
