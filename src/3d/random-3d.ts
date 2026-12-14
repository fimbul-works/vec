import { PI2 } from "../constants.js";
import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Creates a random unit 3D vector uniformly distributed on the unit sphere.
 * @param random - Random number generator returning values in `[0, 1)` (default: `Math.random`).
 * @returns A new unit `Vec3Like`.
 */
export function random3D(random?: () => number): Vec3Like;
/**
 * Writes a random unit 3D vector into `out`.
 * @param random - Random number generator returning values in `[0, 1)` (defaults to `Math.random` when `undefined`).
 * @param out - Target vector to receive the random unit vector.
 * @returns The `out` vector.
 */
export function random3D<TOut extends Vec3DLike>(random: (() => number) | undefined, out: TOut): TOut;
/**
 * Creates a random unit 3D vector uniformly distributed on the unit sphere.
 * @param random - Random number generator returning values in `[0, 1)` (defaults to `Math.random` when `undefined`).
 * @param out - Optional target vector to receive the random unit vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function random3D<TOut extends Vec3DLike>(random: () => number = Math.random, out?: TOut): Vec3Like | TOut {
  const theta = Math.acos(2 * random() - 1);
  const phi = random() * PI2;
  const sinTheta = Math.sin(theta);
  return write3D(sinTheta * Math.cos(phi), sinTheta * Math.sin(phi), Math.cos(theta), out);
}
