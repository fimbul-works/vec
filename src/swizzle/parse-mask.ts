import { isStr } from "@fimbul-works/hvat";
import { families } from "./contants.js";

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
