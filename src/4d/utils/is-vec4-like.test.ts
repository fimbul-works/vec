import { describe, expect, test } from "vitest";
import { GLVec2 } from "../../2d/classes/gl-vec2.js";
import { Vec2 } from "../../2d/classes/vec2.js";
import { GLVec3 } from "../../3d/classes/gl-vec3.js";
import { Vec3 } from "../../3d/classes/vec3.js";
import { ArrayProxyVec4, GLArrayProxyVec4, GLProxyVec4, GLVec4, ProxyVec4, Vec4 } from "../classes/index.js";
import { isGLVec4Like, isVec4Like } from "./is-vec4-like.js";

describe("isVec4Like", () => {
  test("returns true for Vec4, ProxyVec4, ArrayProxyVec4, and GL counterparts", () => {
    expect(isVec4Like(new Vec4(1, 2, 3, 4))).toBe(true);
    expect(isVec4Like(new GLVec4(1, 2, 3, 4))).toBe(true);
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
    expect(
      isVec4Like(
        new GLProxyVec4(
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
    expect(isVec4Like(new GLArrayProxyVec4([1, 2, 3, 4], 0, 0))).toBe(true);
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

describe("isGLVec4Like", () => {
  test("returns true for GLVec4, GLProxyVec4, and GLArrayProxyVec4", () => {
    expect(isGLVec4Like(new GLVec4(1, 2, 3, 4))).toBe(true);
    expect(
      isGLVec4Like(
        new GLProxyVec4(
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
    expect(isGLVec4Like(new GLArrayProxyVec4([1, 2, 3, 4], 0, 0))).toBe(true);
  });

  test("returns false for base Vec4 classes, plain objects, tuples, typed arrays, GLVec2, GLVec3, and primitives", () => {
    expect(isGLVec4Like(new Vec4(1, 2, 3, 4))).toBe(false);
    expect(
      isGLVec4Like(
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
    ).toBe(false);
    expect(isGLVec4Like(new ArrayProxyVec4([1, 2, 3, 4], 0, 0))).toBe(false);
    expect(isGLVec4Like({ x: 1, y: 2, z: 3, w: 4 })).toBe(false);
    expect(isGLVec4Like([1, 2, 3, 4])).toBe(false);
    expect(isGLVec4Like(new Float32Array([1, 2, 3, 4]))).toBe(false);
    expect(isGLVec4Like(new GLVec2(1, 2))).toBe(false);
    expect(isGLVec4Like(new GLVec3(1, 2, 3))).toBe(false);
    expect(isGLVec4Like(null)).toBe(false);
    expect(isGLVec4Like(undefined)).toBe(false);
    expect(isGLVec4Like(42)).toBe(false);
  });
});
