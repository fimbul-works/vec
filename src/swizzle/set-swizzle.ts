import { parseMask } from "./parse-mask.js";
import { readComponent } from "./read-components.js";
import type { Vector, WriteKeys } from "./types.js";
import { vectorWidth } from "./vector-width.js";
import { writeSwizzleComponents } from "./write-swizzle-components.js";

/**
 * Assigns source components in canonical order to the destination positions
 * named by the mask and returns the destination. The source width must match
 * the mask length. Keys must be unique and belong to one family.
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
