import { describe, expect, test } from "vitest";
import { angleBetween3D } from "./angle-between-3d.js";
import { Vec3 } from "./classes/vec3.js";

describe("angleBetween3D", () => {
  test("computes angle between vectors and handles precision/zero edge cases", () => {
    expect(angleBetween3D([1, 0, 0], [0, 1, 0])).toBeCloseTo(Math.PI / 2);
    expect(angleBetween3D(new Vec3(1, 0, 0), { x: -1, y: 0, z: 0 })).toBeCloseTo(Math.PI);
    expect(angleBetween3D([1, 1, 1], [1, 1, 1])).toBeCloseTo(0);
    expect(angleBetween3D([0, 0, 0], [1, 0, 0])).toBe(0);
  });
});
