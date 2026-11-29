import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { isEqualApprox2D } from "./is-equal-approx-2d.js";

describe("isEqualApprox2D", () => {
  test("checks component-wise equality within epsilon", () => {
    expect(isEqualApprox2D([1.0001, 2.0001], { x: 1.0002, y: 2.0002 }, 0.001)).toBe(true);
    expect(isEqualApprox2D(new Vec2(1.0001, 2.0001), [1.0002, 2.0002], 0.00001)).toBe(false);
    expect(isEqualApprox2D([1, 2], [1 + Number.EPSILON, 2])).toBe(true);
    expect(isEqualApprox2D([1, 2], [1 + Number.EPSILON * 2, 2])).toBe(false);
  });
});
