import { parseMask } from "./parse-mask.js";
import { readComponent } from "./read-components.js";
import type { Vector, WriteKeys } from "./types.js";
import { vectorWidth } from "./vector-width.js";
import { writeSwizzleComponents } from "./write-swizzle-components.js";

/**
 * Assigns source components in canonical order to the destination positions named by the mask.
 * Snapshots the source before writing so the vectors can share backing storage.
 * @param source - Vector with exactly as many components as there are keys.
 * @param keys - Two to four distinct lowercase letters from one of xyzw, rgba, or stpq.
 * @param out - Destination vector. Components outside the mask retain their values.
 * @returns The destination vector.
 * @throws {TypeError} If the mask uses invalid, mixed, or repeated keys, a vector shape is unsupported, or a required component is nonnumeric.
 * @throws {RangeError} If the mask length or a component index is out of range, or the source width differs from the mask length.
 */
export function setSwizzle<V extends Vector, const K extends string, O extends Vector>(
  source: V,
  keys: K & WriteKeys<NoInfer<V>, K, NoInfer<O>>,
  out: O,
): O {
  const width = vectorWidth(out);
  const indices = parseMask(keys, width, true);
  if (vectorWidth(source) !== indices.length) {
    throw new RangeError("Swizzle source width must match the mask length");
  }

  const values = indices.map((_, index) => readComponent(source, index));
  writeSwizzleComponents(out, width, indices, values);
  return out;
}
