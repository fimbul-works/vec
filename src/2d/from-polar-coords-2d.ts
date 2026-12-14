import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Creates a 2D vector from polar coordinates `(phi, magnitude)`.
 * @param phi - Angle in radians.
 * @param magnitude - Radius / magnitude (default: `1`).
 * @returns A new `Vec2Like`.
 */
export function fromPolarCoords2D(phi: number, magnitude?: number): Vec2Like;
/**
 * Writes a 2D vector computed from polar coordinates `(phi, magnitude)` into `out`.
 * @param phi - Angle in radians.
 * @param magnitude - Radius / magnitude (defaults to `1` when `undefined`).
 * @param out - Target vector to receive the result.
 * @returns The `out` vector.
 */
export function fromPolarCoords2D<TOut extends Vec2DLike>(phi: number, magnitude: number | undefined, out: TOut): TOut;
/**
 * Creates a 2D vector from polar coordinates `(phi, magnitude)`.
 * @param phi - Angle in radians.
 * @param magnitude - Radius / magnitude (defaults to `1` when `undefined`).
 * @param out - Optional target vector to receive the result.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function fromPolarCoords2D<TOut extends Vec2DLike>(
  phi: number,
  magnitude: number = 1,
  out?: TOut,
): Vec2Like | TOut {
  return write2D(magnitude * Math.cos(phi), magnitude * Math.sin(phi), out);
}
