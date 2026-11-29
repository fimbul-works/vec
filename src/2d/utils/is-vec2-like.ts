import { isClass } from "@fimbul-works/hvat";
import { ArrayProxyVec2, ProxyVec2, Vec2 } from "../classes/index.js";
import type { Vec2Like } from "../types.js";

/**
 * Checks if an object is a {@link Vec2Like}.
 * @param obj The object to check.
 * @returns `true` if the object is a {@link Vec2Like}, `false` otherwise.
 */
export function isVec2Like(obj: unknown): obj is Vec2Like {
  return isClass(obj, Vec2) || isClass(obj, ProxyVec2) || isClass(obj, ArrayProxyVec2);
}
