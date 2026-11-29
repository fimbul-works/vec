import { describe, expect, test } from "vitest";
import { angleY3D } from "./angle-y-3d.js";
import { Vec3 } from "./classes/vec3.js";

describe("angleY3D", () => {
  test("returns angle with positive y-axis", () => {
    expect(angleY3D([0, 1, 0])).toBeCloseTo(0);
    expect(angleY3D([1, 0, 0])).toBeCloseTo(Math.PI / 2);
    expect(angleY3D([0, 0, 1])).toBeCloseTo(Math.PI / 2);
    expect(angleY3D(new Vec3(0, -1, 0))).toBeCloseTo(Math.PI);
    expect(angleY3D([1, 1, 1])).toBeCloseTo(Math.acos(1 / Math.sqrt(3)));
  });
});
