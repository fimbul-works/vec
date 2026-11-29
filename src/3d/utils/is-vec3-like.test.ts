import { describe, expect, test } from "vitest";
import { Vec2 } from "../../2d/classes/vec2.js";
import { ArrayProxyVec3 } from "../classes/array-proxy-vec3.js";
import { ProxyVec3 } from "../classes/proxy-vec3.js";
import { Vec3 } from "../classes/vec3.js";
import { isVec3Like } from "./is-vec3-like.js";

describe("isVec3Like", () => {
  test("returns true for Vec3, ProxyVec3, and ArrayProxyVec3", () => {
    expect(isVec3Like(new Vec3(1, 2, 3))).toBe(true);
    expect(
      isVec3Like(
        new ProxyVec3(
          () => 1,
          () => 2,
          () => 3,
          () => {},
          () => {},
          () => {},
        ),
      ),
    ).toBe(true);
    expect(isVec3Like(new ArrayProxyVec3([1, 2, 3], 0, 0))).toBe(true);
  });

  test("returns false for plain objects, tuples, typed arrays, Vec2, and primitives", () => {
    expect(isVec3Like({ x: 1, y: 2, z: 3 })).toBe(false);
    expect(isVec3Like([1, 2, 3])).toBe(false);
    expect(isVec3Like(new Float32Array([1, 2, 3]))).toBe(false);
    expect(isVec3Like(new Vec2(1, 2))).toBe(false);
    expect(isVec3Like(null)).toBe(false);
    expect(isVec3Like(undefined)).toBe(false);
    expect(isVec3Like(42)).toBe(false);
  });
});
