import { describe, expect, test } from "vitest";
import { Vec3 } from "../../3d/index.js";
import { Vec2, vec2 } from "../index.js";

describe("vec2", () => {
  test("creates a new vector from the leading components of a larger vector", () => {
    const result = vec2(new Vec3(1, 2, 3));

    expect(result).toBeInstanceOf(Vec2);
    expect(result.xy).toEqual([1, 2]);
  });

  test("fills all components from one scalar", () => {
    expect(vec2(7).xy).toEqual([7, 7]);
  });

  test("rejects too few components", () => {
    expect(() => vec2([1])).toThrow(RangeError);
  });

  test("the GL entry point creates a GLVec2", async () => {
    const gl = await import("../../index.gl.js");

    try {
      const result = gl.vec2(1, 2);
      expect(result).toBeInstanceOf(gl.GLVec2);
      expect(result.xy).toEqual([1, 2]);
    } finally {
      gl.setVec2Constructor(gl.Vec2);
      gl.setVec3Constructor(gl.Vec3);
      gl.setVec4Constructor(gl.Vec4);
    }
  });
});
