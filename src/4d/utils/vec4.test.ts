import { describe, expect, test } from "vitest";
import { Vec2 } from "../../2d/classes/vec2.js";
import { Vec3 } from "../../3d/index.js";
import { Vec4, vec4 } from "../index.js";

describe("vec4", () => {
  test("creates a vector from a vector and a scalar", () => {
    const result = vec4(new Vec3(1, 0, 0.25), 0.5);

    expect(result).toBeInstanceOf(Vec4);
    expect(result.xyzw).toEqual([1, 0, 0.25, 0.5]);
  });

  test("fills all components from one scalar", () => {
    expect(vec4(7).xyzw).toEqual([7, 7, 7, 7]);
  });

  test("creates a vector from multiple variables", () => {
    expect(vec4(new Vec2(1, 2), [3, 4]).xyzw).toEqual([1, 2, 3, 4]);
  });

  test("rejects too few components", () => {
    expect(() => vec4(new Vec3(1, 2, 3))).toThrow(RangeError);
  });

  test("the GL entry point creates a GLVec4", async () => {
    const gl = await import("../../index.gl.js");

    try {
      const result = gl.vec4(new gl.GLVec3(1, 0, 0.25), 0.5);
      expect(result).toBeInstanceOf(gl.GLVec4);
      expect(result.xyzw).toEqual([1, 0, 0.25, 0.5]);
    } finally {
      gl.setVec2Constructor(gl.Vec2);
      gl.setVec3Constructor(gl.Vec3);
      gl.setVec4Constructor(gl.Vec4);
    }
  });
});
