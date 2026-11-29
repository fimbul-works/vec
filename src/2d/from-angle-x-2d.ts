import type { Vec2 } from "./classes/vec2.js";
import type { Vec2DLike } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Creates a 2D vector from an angle relative to the positive x-axis.
 * @param phi - Angle in radians.
 * @param magnitude - Vector magnitude (default: `1`).
 * @returns A new `Vec2`.
 */
export function fromAngleX2D(phi: number, magnitude?: number): Vec2;
/**
 * Writes a 2D vector computed from an x-axis angle and magnitude into `out`.
 * @param phi - Angle in radians.
 * @param magnitude - Vector magnitude (defaults to `1` when `undefined`).
 * @param out - Target vector to receive the result.
 * @returns The `out` vector.
 */
export function fromAngleX2D<TOut extends Vec2DLike>(phi: number, magnitude: number | undefined, out: TOut): TOut;
export function fromAngleX2D<TOut extends Vec2DLike>(phi: number, magnitude: number = 1, out?: TOut): Vec2 | TOut {
  return write2D(magnitude * Math.cos(phi), magnitude * Math.sin(phi), out);
}
