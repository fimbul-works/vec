import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { isInfinite3D } from "./is-infinite-3d.js";

describe("isInfinite3D", () => {
  test("detects positive and negative infinity in any component", () => {
    expect(isInfinite3D([Number.POSITIVE_INFINITY, 0, 0])).toBe(true);
    expect(isInfinite3D({ x: 0, y: Number.NEGATIVE_INFINITY, z: 0 })).toBe(true);
    expect(isInfinite3D(new Vec3(0, 1, Number.NEGATIVE_INFINITY))).toBe(true);
    expect(isInfinite3D(new Float64Array([1, 2, Number.POSITIVE_INFINITY]))).toBe(true);
    expect(isInfinite3D([1, 2, 3])).toBe(false);
    expect(isInfinite3D([Number.NaN, 0, 0])).toBe(false);
  });
});
