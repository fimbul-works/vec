import { isClass } from "@fimbul-works/hvat";
import { ArrayProxyVec3, ProxyVec3, Vec3 } from "../classes/index.js";
import type { Vec3Like } from "../types.js";

/**
 * Checks if an object is a {@link Vec3Like}.
 * @param obj - The object to check.
 * @returns `true` if the object is a {@link Vec3Like}, `false` otherwise.
 */
export function isVec3Like(obj: unknown): obj is Vec3Like {
  return isClass(obj, Vec3) || isClass(obj, ProxyVec3) || isClass(obj, ArrayProxyVec3);
}
