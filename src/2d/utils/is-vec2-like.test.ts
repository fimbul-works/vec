import { describe, expect, test } from "vitest";
import { Vec3 } from "../../3d/classes/vec3.js";
import { ArrayProxyVec2, ProxyVec2, Vec2 } from "../classes/index.js";
import { isVec2Like } from "./is-vec2-like.js";

describe("isVec2Like", () => {
  test("returns true for Vec2, ProxyVec2, and ArrayProxyVec2", () => {
    expect(isVec2Like(new Vec2(1, 2))).toBe(true);
    expect(
      isVec2Like(
        new ProxyVec2(
          () => 1,
          () => 2,
          () => {},
          () => {},
        ),
      ),
    ).toBe(true);
    expect(isVec2Like(new ArrayProxyVec2([1, 2], 0, 0))).toBe(true);
  });

  test("returns false for plain objects, tuples, typed arrays, Vec3, and primitives", () => {
    expect(isVec2Like({ x: 1, y: 2 })).toBe(false);
    expect(isVec2Like([1, 2])).toBe(false);
    expect(isVec2Like(new Float32Array([1, 2]))).toBe(false);
    expect(isVec2Like(new Vec3(1, 2, 3))).toBe(false);
    expect(isVec2Like(null)).toBe(false);
    expect(isVec2Like(undefined)).toBe(false);
    expect(isVec2Like(42)).toBe(false);
  });
});
