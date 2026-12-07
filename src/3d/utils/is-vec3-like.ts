import { isClass } from "@fimbul-works/hvat";
import { ArrayProxyVec3, GLArrayProxyVec3, GLProxyVec3, GLVec3, ProxyVec3, Vec3 } from "../classes/index.js";
import type { GLVec3Like, Vec3Like } from "../types.js";

/**
 * Checks if an object is a {@link Vec3Like}.
 * @param obj - The object to check.
 * @returns `true` if the object is a {@link Vec3Like}, `false` otherwise.
 */
export function isVec3Like(obj: unknown): obj is Vec3Like {
  return isClass(obj, Vec3) || isClass(obj, ProxyVec3) || isClass(obj, ArrayProxyVec3);
}

/**
 * Checks if an object is a GLSL-style {@link GLVec3Like}.
 * @param obj - The object to check.
 * @returns `true` if the object is a GLSL-style {@link GLVec3Like}, `false` otherwise.
 */
export function isGLVec3Like(obj: unknown): obj is GLVec3Like {
  return isClass(obj, GLVec3) || isClass(obj, GLProxyVec3) || isClass(obj, GLArrayProxyVec3);
}
