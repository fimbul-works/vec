import { isStr } from "@fimbul-works/hvat";
import { families } from "./contants.js";

/**
 * Validates a swizzle mask and translates its aliases into canonical component indices.
 * @param keys - Two to four lowercase letters from one of xyzw, rgba, or stpq.
 * @param width - Number of available components on the vector the mask addresses.
 * @param unique - Whether each index may appear at most once. Defaults to false.
 * @returns Zero-based component indices in mask order.
 * @throws {TypeError} If the mask is non-string, uses unknown or mixed keys, or violates uniqueness.
 * @throws {RangeError} If the mask length or a component index is out of range.
 */
export function parseMask(keys: string, width: number, unique = false): number[] {
  if (!isStr(keys)) throw new TypeError("Swizzle keys must be a string");
  if (keys.length < 2 || keys.length > 4) throw new RangeError("A swizzle requires two to four keys");

  const family = families.find((family) => family.includes(keys[0]));
  const indices = Array.from(keys, (key) => {
    const index = family?.indexOf(key) ?? -1;
    if (index < 0) throw new TypeError("Swizzle keys must belong to one of xyzw, rgba, or stpq");
    if (index >= width) throw new RangeError(`Swizzle component "${key}" is outside the vector`);
    return index;
  });
  if (unique && new Set(indices).size !== indices.length) {
    throw new TypeError("Swizzle destination keys must be unique");
  }
  return indices;
}
