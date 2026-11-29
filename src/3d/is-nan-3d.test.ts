import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { isNaN3D } from "./is-nan-3d.js";

describe("isNaN3D", () => {
  test("detects NaN in any component", () => {
    expect(isNaN3D([Number.NaN, 0, 0])).toBe(true);
    expect(isNaN3D({ x: 0, y: Number.NaN, z: 0 })).toBe(true);
    expect(isNaN3D(new Vec3(0, 1, Number.NaN))).toBe(true);
    expect(isNaN3D(new Float32Array([1, 2, Number.NaN]))).toBe(true);
    expect(isNaN3D([1, 2, 3])).toBe(false);
    expect(isNaN3D([Number.POSITIVE_INFINITY, 0, 0])).toBe(false);
  });
});
