import { isClass } from "@fimbul-works/hvat";
import { ArrayProxyVec2, GLArrayProxyVec2, GLProxyVec2, GLVec2, ProxyVec2, Vec2 } from "../classes/index.js";
import type { GLVec2Like, Vec2Like } from "../types.js";

/**
 * Checks if an object is a {@link Vec2Like}.
 * @param obj The object to check.
 * @returns `true` if the object is a {@link Vec2Like}, `false` otherwise.
 */
export function isVec2Like(obj: unknown): obj is Vec2Like {
  return isClass(obj, Vec2) || isClass(obj, ProxyVec2) || isClass(obj, ArrayProxyVec2);
}

/**
 * Checks if an object is a GLSL-style {@link GLVec2Like}.
 * @param obj The object to check.
 * @returns `true` if the object is a GLSL-style {@link GLVec2Like}, `false` otherwise.
 */
export function isGLVec2Like(obj: unknown): obj is GLVec2Like {
  return isClass(obj, GLVec2) || isClass(obj, GLProxyVec2) || isClass(obj, GLArrayProxyVec2);
}
