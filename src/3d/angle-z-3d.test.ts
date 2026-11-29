import { describe, expect, test } from "vitest";
import { angleZ3D } from "./angle-z-3d.js";
import { Vec3 } from "./classes/vec3.js";

describe("angleZ3D", () => {
  test("returns angle with positive z-axis", () => {
    expect(angleZ3D([0, 0, 1])).toBeCloseTo(0);
    expect(angleZ3D([1, 0, 0])).toBeCloseTo(Math.PI / 2);
    expect(angleZ3D([0, 1, 0])).toBeCloseTo(Math.PI / 2);
    expect(angleZ3D(new Vec3(0, 0, -1))).toBeCloseTo(Math.PI);
    expect(angleZ3D([1, 1, 1])).toBeCloseTo(Math.acos(1 / Math.sqrt(3)));
  });
});
