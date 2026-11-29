import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { isEqualApprox3D } from "./is-equal-approx-3d.js";

describe("isEqualApprox3D", () => {
  test("checks component-wise equality within epsilon", () => {
    expect(isEqualApprox3D([1.0001, 2.0001, 3.0001], { x: 1.0002, y: 2.0002, z: 3.0002 }, 0.001)).toBe(true);
    expect(isEqualApprox3D(new Vec3(1.0001, 2.0001, 3.0001), [1.0002, 2.0002, 3.0002], 0.00001)).toBe(false);
    expect(isEqualApprox3D([1, 2, 3], [1 + Number.EPSILON, 2, 3])).toBe(true);
    expect(isEqualApprox3D([1, 2, 3], [1, 2, 3 + Number.EPSILON * 4])).toBe(false);
  });
});
