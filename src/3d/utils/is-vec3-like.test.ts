import { describe, expect, test } from "vitest";
import { GLVec2 } from "../../2d/classes/gl-vec2.js";
import { Vec2 } from "../../2d/classes/vec2.js";
import { ArrayProxyVec3, GLArrayProxyVec3, GLProxyVec3, GLVec3, ProxyVec3, Vec3 } from "../classes/index.js";
import { isGLVec3Like, isVec3Like } from "./is-vec3-like.js";

describe("isVec3Like", () => {
  test("returns true for Vec3, ProxyVec3, ArrayProxyVec3, and GL counterparts", () => {
    expect(isVec3Like(new Vec3(1, 2, 3))).toBe(true);
    expect(isVec3Like(new GLVec3(1, 2, 3))).toBe(true);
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
    expect(
      isVec3Like(
        new GLProxyVec3(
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
    expect(isVec3Like(new GLArrayProxyVec3([1, 2, 3], 0, 0))).toBe(true);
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

describe("isGLVec3Like", () => {
  test("returns true for GLVec3, GLProxyVec3, and GLArrayProxyVec3", () => {
    expect(isGLVec3Like(new GLVec3(1, 2, 3))).toBe(true);
    expect(
      isGLVec3Like(
        new GLProxyVec3(
          () => 1,
          () => 2,
          () => 3,
          () => {},
          () => {},
          () => {},
        ),
      ),
    ).toBe(true);
    expect(isGLVec3Like(new GLArrayProxyVec3([1, 2, 3], 0, 0))).toBe(true);
  });

  test("returns false for base Vec3 classes, plain objects, tuples, typed arrays, GLVec2, and primitives", () => {
    expect(isGLVec3Like(new Vec3(1, 2, 3))).toBe(false);
    expect(
      isGLVec3Like(
        new ProxyVec3(
          () => 1,
          () => 2,
          () => 3,
          () => {},
          () => {},
          () => {},
        ),
      ),
    ).toBe(false);
    expect(isGLVec3Like(new ArrayProxyVec3([1, 2, 3], 0, 0))).toBe(false);
    expect(isGLVec3Like({ x: 1, y: 2, z: 3 })).toBe(false);
    expect(isGLVec3Like([1, 2, 3])).toBe(false);
    expect(isGLVec3Like(new Float32Array([1, 2, 3]))).toBe(false);
    expect(isGLVec3Like(new GLVec2(1, 2))).toBe(false);
    expect(isGLVec3Like(null)).toBe(false);
    expect(isGLVec3Like(undefined)).toBe(false);
    expect(isGLVec3Like(42)).toBe(false);
  });
});
