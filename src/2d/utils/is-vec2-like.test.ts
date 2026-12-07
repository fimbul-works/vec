import { describe, expect, test } from "vitest";
import { GLVec3 } from "../../3d/classes/gl-vec3.js";
import { Vec3 } from "../../3d/classes/vec3.js";
import { ArrayProxyVec2, GLArrayProxyVec2, GLProxyVec2, GLVec2, ProxyVec2, Vec2 } from "../classes/index.js";
import { isGLVec2Like, isVec2Like } from "./is-vec2-like.js";

describe("isVec2Like", () => {
  test("returns true for Vec2, ProxyVec2, ArrayProxyVec2, and GL counterparts", () => {
    expect(isVec2Like(new Vec2(1, 2))).toBe(true);
    expect(isVec2Like(new GLVec2(1, 2))).toBe(true);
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
    expect(
      isVec2Like(
        new GLProxyVec2(
          () => 1,
          () => 2,
          () => {},
          () => {},
        ),
      ),
    ).toBe(true);
    expect(isVec2Like(new ArrayProxyVec2([1, 2], 0, 0))).toBe(true);
    expect(isVec2Like(new GLArrayProxyVec2([1, 2], 0, 0))).toBe(true);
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

describe("isGLVec2Like", () => {
  test("returns true for GLVec2, GLProxyVec2, and GLArrayProxyVec2", () => {
    expect(isGLVec2Like(new GLVec2(1, 2))).toBe(true);
    expect(
      isGLVec2Like(
        new GLProxyVec2(
          () => 1,
          () => 2,
          () => {},
          () => {},
        ),
      ),
    ).toBe(true);
    expect(isGLVec2Like(new GLArrayProxyVec2([1, 2], 0, 0))).toBe(true);
  });

  test("returns false for base Vec2 classes, plain objects, tuples, typed arrays, GLVec3, and primitives", () => {
    expect(isGLVec2Like(new Vec2(1, 2))).toBe(false);
    expect(
      isGLVec2Like(
        new ProxyVec2(
          () => 1,
          () => 2,
          () => {},
          () => {},
        ),
      ),
    ).toBe(false);
    expect(isGLVec2Like(new ArrayProxyVec2([1, 2], 0, 0))).toBe(false);
    expect(isGLVec2Like({ x: 1, y: 2 })).toBe(false);
    expect(isGLVec2Like([1, 2])).toBe(false);
    expect(isGLVec2Like(new Float32Array([1, 2]))).toBe(false);
    expect(isGLVec2Like(new GLVec3(1, 2, 3))).toBe(false);
    expect(isGLVec2Like(null)).toBe(false);
    expect(isGLVec2Like(undefined)).toBe(false);
    expect(isGLVec2Like(42)).toBe(false);
  });
});
