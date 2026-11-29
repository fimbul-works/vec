import { PI2 } from "../constants.js";
import type { Vec3 } from "./classes/vec3.js";
import type { Vec3DLike } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Creates a random unit 3D vector uniformly distributed on the unit sphere.
 * @param random - Random number generator returning values in `[0, 1)` (default: `Math.random`).
 * @returns A new unit `Vec3`.
 */
export function random3D(random?: () => number): Vec3;
/**
 * Writes a random unit 3D vector into `out`.
 * @param random - Random number generator returning values in `[0, 1)` (defaults to `Math.random` when `undefined`).
 * @param out - Target vector to receive the random unit vector.
 * @returns The `out` vector.
 */
export function random3D<TOut extends Vec3DLike>(random: (() => number) | undefined, out: TOut): TOut;
export function random3D<TOut extends Vec3DLike>(random: () => number = Math.random, out?: TOut): Vec3 | TOut {
  const theta = Math.acos(2 * random() - 1);
  const phi = random() * PI2;
  const sinTheta = Math.sin(theta);
  return write3D(sinTheta * Math.cos(phi), sinTheta * Math.sin(phi), Math.cos(theta), out);
}
