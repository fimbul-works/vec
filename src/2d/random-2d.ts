import { PI2 } from "../constants.js";
import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Creates a random unit 2D vector.
 * @param random - Random number generator returning values in `[0, 1)` (default: `Math.random`).
 * @returns A new unit `Vec2Like`.
 */
export function random2D(random?: () => number): Vec2Like;
/**
 * Writes a random unit 2D vector into `out`.
 * @param random - Random number generator returning values in `[0, 1)` (defaults to `Math.random` when `undefined`).
 * @param out - Target vector to receive the random unit vector.
 * @returns The `out` vector.
 */
export function random2D<TOut extends Vec2DLike>(random: (() => number) | undefined, out: TOut): TOut;
/**
 * Creates a random unit 2D vector.
 * @param random - Random number generator returning values in `[0, 1)` (defaults to `Math.random` when `undefined`).
 * @param out - Optional target vector to receive the random unit vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function random2D<TOut extends Vec2DLike>(random: () => number = Math.random, out?: TOut): Vec2Like | TOut {
  const phi = random() * PI2;
  return write2D(Math.cos(phi), Math.sin(phi), out);
}
