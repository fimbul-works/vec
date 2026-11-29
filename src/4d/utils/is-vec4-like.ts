import { isClass } from "@fimbul-works/hvat";
import { ArrayProxyVec4, ProxyVec4, Vec4 } from "../classes/index.js";
import type { Vec4Like } from "../types.js";

/**
 * Checks if an object is a {@link Vec4Like}.
 * @param obj - The object to check.
 * @returns `true` if the object is a {@link Vec4Like}, `false` otherwise.
 */
export function isVec4Like(obj: unknown): obj is Vec4Like {
  return isClass(obj, Vec4) || isClass(obj, ProxyVec4) || isClass(obj, ArrayProxyVec4);
}
