import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { isZero3D } from "./is-zero-3d.js";

describe("isZero3D", () => {
  test("checks exact zero across mixed inputs", () => {
    expect(isZero3D([0, 0, 0])).toBe(true);
    expect(isZero3D({ x: 0, y: 0, z: 0 })).toBe(true);
    expect(isZero3D(new Vec3(0, 0, 0))).toBe(true);
    expect(isZero3D(new Float32Array([0, 0, 0]))).toBe(true);
    expect(isZero3D([0, 0, 0.0001])).toBe(false);
    expect(isZero3D([1, 0, 0])).toBe(false);
  });
});
