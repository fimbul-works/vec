import { describe, expect, test } from "vitest";
import { Vec2 } from "../../2d/classes/vec2.js";
import { Vec3 } from "../../3d/classes/vec3.js";
import { ArrayProxyVec4 } from "../classes/array-proxy-vec4.js";
import { ProxyVec4 } from "../classes/proxy-vec4.js";
import { Vec4 } from "../classes/vec4.js";
import { isVec4Like } from "./is-vec4-like.js";

describe("isVec4Like", () => {
  test("returns true for Vec4, ProxyVec4, and ArrayProxyVec4", () => {
    expect(isVec4Like(new Vec4(1, 2, 3, 4))).toBe(true);
    expect(
      isVec4Like(
        new ProxyVec4(
          () => 1,
          () => 2,
          () => 3,
          () => 4,
          () => {},
          () => {},
          () => {},
          () => {},
        ),
      ),
    ).toBe(true);
    expect(isVec4Like(new ArrayProxyVec4([1, 2, 3, 4], 0, 0))).toBe(true);
  });

  test("returns false for plain objects, tuples, typed arrays, Vec2, Vec3, and primitives", () => {
    expect(isVec4Like({ x: 1, y: 2, z: 3, w: 4 })).toBe(false);
    expect(isVec4Like([1, 2, 3, 4])).toBe(false);
    expect(isVec4Like(new Float32Array([1, 2, 3, 4]))).toBe(false);
    expect(isVec4Like(new Vec2(1, 2))).toBe(false);
    expect(isVec4Like(new Vec3(1, 2, 3))).toBe(false);
    expect(isVec4Like(null)).toBe(false);
    expect(isVec4Like(undefined)).toBe(false);
    expect(isVec4Like(42)).toBe(false);
  });
});
