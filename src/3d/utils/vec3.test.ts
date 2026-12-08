import { describe, expect, test } from "vitest";
import { Vec2 } from "../../index.gl.js";
import { Vec3, vec3 } from "../index.js";

describe("vec3", () => {
  test("creates a vector from an array", () => {
    const result = vec3([0.5, 0, 1]);

    expect(result).toBeInstanceOf(Vec3);
    expect(result.xyz).toEqual([0.5, 0, 1]);
  });

  test("fills all components from one scalar", () => {
    expect(vec3(7).xyz).toEqual([7, 7, 7]);
  });

  test("creates a vector from multiple variables", () => {
    expect(vec3(new Vec2(1, 2), 3).xyz).toEqual([1, 2, 3]);
  });

  test("rejects too few components", () => {
    expect(() => vec3(1, 2)).toThrow(RangeError);
  });

  test("the GL entry point creates a GLVec3", async () => {
    const gl = await import("../../index.gl.js");

    try {
      const result = gl.vec3(0.5, 0, 1);
      expect(result).toBeInstanceOf(gl.GLVec3);
      expect(result.xyz).toEqual([0.5, 0, 1]);
    } finally {
      gl.setVec2Constructor(gl.Vec2);
      gl.setVec3Constructor(gl.Vec3);
      gl.setVec4Constructor(gl.Vec4);
    }
  });
});
