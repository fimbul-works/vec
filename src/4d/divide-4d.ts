import type { Vec4DLike, Vec4Like } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Divides vector `a` by vector `b` component-wise (`a / b`).
 * @param a - Dividend vector.
 * @param b - Divisor vector.
 * @returns A new `Vec4Like` containing the component-wise quotient.
 */
export function divide4D(a: Vec4DLike, b: Vec4DLike): Vec4Like;
/**
 * Divides vector `a` by vector `b` component-wise (`a / b`) and writes the result into `out`.
 * @param a - Dividend vector.
 * @param b - Divisor vector.
 * @param out - Target vector to receive the quotient.
 * @returns The `out` vector.
 */
export function divide4D<TOut extends Vec4DLike>(a: Vec4DLike, b: Vec4DLike, out: TOut): TOut;
/**
 * Divides vector `a` by vector `b` component-wise (`a / b`).
 * @param a - Dividend vector.
 * @param b - Divisor vector.
 * @param out - Optional target vector to receive the quotient.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function divide4D<TOut extends Vec4DLike>(a: Vec4DLike, b: Vec4DLike, out?: TOut): Vec4Like | TOut {
  let ax: number;
  let ay: number;
  let az: number;
  let aw: number;
  let bx: number;
  let by: number;
  let bz: number;
  let bw: number;
  if ("x" in a) {
    ({ x: ax, y: ay, z: az, w: aw } = a);
  } else {
    ax = a[0];
    ay = a[1];
    az = a[2];
    aw = a[3];
  }
  if ("x" in b) {
    ({ x: bx, y: by, z: bz, w: bw } = b);
  } else {
    bx = b[0];
    by = b[1];
    bz = b[2];
    bw = b[3];
  }
  return write4D(ax / bx, ay / by, az / bz, aw / bw, out);
}
