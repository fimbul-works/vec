import { describe, expect, test } from "vitest";
import { angleX3D } from "./angle-x-3d.js";
import { Vec3 } from "./classes/vec3.js";

describe("angleX3D", () => {
  test("returns angle with positive x-axis", () => {
    expect(angleX3D([1, 0, 0])).toBeCloseTo(0);
    expect(angleX3D([0, 1, 0])).toBeCloseTo(Math.PI / 2);
    expect(angleX3D([0, 0, 1])).toBeCloseTo(Math.PI / 2);
    expect(angleX3D(new Vec3(-1, 0, 0))).toBeCloseTo(Math.PI);
    expect(angleX3D([1, 1, 1])).toBeCloseTo(Math.acos(1 / Math.sqrt(3)));
  });
});
