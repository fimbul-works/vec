import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Divides vector `a` by vector `b` component-wise (`a / b`).
 * @param a - Dividend vector.
 * @param b - Divisor vector.
 * @returns A new `Vec3Like` containing the component-wise quotient.
 */
export function divide3D(a: Vec3DLike, b: Vec3DLike): Vec3Like;
/**
 * Divides vector `a` by vector `b` component-wise (`a / b`) and writes the result into `out`.
 * @param a - Dividend vector.
 * @param b - Divisor vector.
 * @param out - Target vector to receive the quotient.
 * @returns The `out` vector.
 */
export function divide3D<TOut extends Vec3DLike>(a: Vec3DLike, b: Vec3DLike, out: TOut): TOut;
/**
 * Divides vector `a` by vector `b` component-wise (`a / b`).
 * @param a - Dividend vector.
 * @param b - Divisor vector.
 * @param out - Optional target vector to receive the quotient.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function divide3D<TOut extends Vec3DLike>(a: Vec3DLike, b: Vec3DLike, out?: TOut): Vec3Like | TOut {
  let ax: number;
  let ay: number;
  let az: number;
  let bx: number;
  let by: number;
  let bz: number;
  if ("x" in a) {
    ({ x: ax, y: ay, z: az } = a);
  } else {
    ax = a[0];
    ay = a[1];
    az = a[2];
  }
  if ("x" in b) {
    ({ x: bx, y: by, z: bz } = b);
  } else {
    bx = b[0];
    by = b[1];
    bz = b[2];
  }
  return write3D(ax / bx, ay / by, az / bz, out);
}
