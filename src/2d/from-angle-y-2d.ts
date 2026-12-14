import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Creates a 2D vector from an angle relative to the positive y-axis.
 * @param phi - Angle in radians.
 * @param magnitude - Vector magnitude (default: `1`).
 * @returns A new `Vec2Like`.
 */
export function fromAngleY2D(phi: number, magnitude?: number): Vec2Like;
/**
 * Writes a 2D vector computed from a y-axis angle and magnitude into `out`.
 * @param phi - Angle in radians.
 * @param magnitude - Vector magnitude (defaults to `1` when `undefined`).
 * @param out - Target vector to receive the result.
 * @returns The `out` vector.
 */
export function fromAngleY2D<TOut extends Vec2DLike>(phi: number, magnitude: number | undefined, out: TOut): TOut;
/**
 * Creates a 2D vector from an angle relative to the positive y-axis.
 * @param phi - Angle in radians.
 * @param magnitude - Vector magnitude (defaults to `1` when `undefined`).
 * @param out - Optional target vector to receive the result.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function fromAngleY2D<TOut extends Vec2DLike>(phi: number, magnitude: number = 1, out?: TOut): Vec2Like | TOut {
  return write2D(magnitude * -Math.sin(phi), magnitude * Math.cos(phi), out);
}
