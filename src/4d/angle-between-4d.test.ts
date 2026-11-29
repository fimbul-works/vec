import { describe, expect, test } from "vitest";
import { angleBetween4D } from "./angle-between-4d.js";
import { Vec4 } from "./classes/vec4.js";

describe("angleBetween4D", () => {
  test("computes angle between vectors and handles precision/zero edge cases", () => {
    expect(angleBetween4D([1, 0, 0, 0], [0, 0, 0, 1])).toBeCloseTo(Math.PI / 2);
    expect(angleBetween4D(new Vec4(1, 0, 0, 0), { x: -1, y: 0, z: 0, w: 0 })).toBeCloseTo(Math.PI);
    expect(angleBetween4D([1, 1, 1, 1], [1, 1, 1, 1])).toBeCloseTo(0);
    expect(angleBetween4D([0, 0, 0, 0], [1, 0, 0, 0])).toBe(0);
  });
});
