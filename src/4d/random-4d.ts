import { PI2 } from "../constants.js";
import type { Vec4DLike, Vec4Like } from "./types.js";
import { write4D } from "./utils/write-4d.js";

/**
 * Creates a random unit 4D vector uniformly distributed on the 3-sphere.
 * @param random - Random number generator returning values in `(0, 1)` (default: `Math.random`).
 * @returns A new unit `Vec4Like`.
 */
export function random4D(random?: () => number): Vec4Like;
/**
 * Writes a random unit 4D vector into `out`.
 * @param random - Random number generator returning values in `(0, 1)` (defaults to `Math.random` when `undefined`).
 * @param out - Target vector to receive the random unit vector.
 * @returns The `out` vector.
 */
export function random4D<TOut extends Vec4DLike>(random: (() => number) | undefined, out: TOut): TOut;
/**
 * Creates a random unit 4D vector uniformly distributed on the 3-sphere.
 * @param random - Random number generator returning values in `(0, 1)` (defaults to `Math.random` when `undefined`).
 * @param out - Optional target vector to receive the random unit vector.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function random4D<TOut extends Vec4DLike>(random: () => number = Math.random, out?: TOut): Vec4Like | TOut {
  const r1 = Math.sqrt(-2 * Math.log(random()));
  const t1 = PI2 * random();
  const r2 = Math.sqrt(-2 * Math.log(random()));
  const t2 = PI2 * random();
  const x = r1 * Math.cos(t1);
  const y = r1 * Math.sin(t1);
  const z = r2 * Math.cos(t2);
  const w = r2 * Math.sin(t2);
  const length = Math.sqrt(x * x + y * y + z * z + w * w);
  return length === 0 ? write4D(0, 0, 0, 0, out) : write4D(x / length, y / length, z / length, w / length, out);
}
