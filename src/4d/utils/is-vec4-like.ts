import { isClass } from "@fimbul-works/hvat";
import { ArrayProxyVec4, GLArrayProxyVec4, GLProxyVec4, GLVec4, ProxyVec4, Vec4 } from "../classes/index.js";
import type { GLVec4Like, Vec4Like } from "../types.js";

/**
 * Checks if an object is a {@link Vec4Like}.
 * @param obj - The object to check.
 * @returns `true` if the object is a {@link Vec4Like}, `false` otherwise.
 */
export function isVec4Like(obj: unknown): obj is Vec4Like {
  return isClass(obj, Vec4) || isClass(obj, ProxyVec4) || isClass(obj, ArrayProxyVec4);
}

/**
 * Checks if an object is a GLSL-style {@link GLVec4Like}.
 * @param obj The object to check.
 * @returns `true` if the object is a GLSL-style {@link GLVec4Like}, `false` otherwise.
 */
export function isGLVec4Like(obj: unknown): obj is GLVec4Like {
  return isClass(obj, GLVec4) || isClass(obj, GLProxyVec4) || isClass(obj, GLArrayProxyVec4);
}
