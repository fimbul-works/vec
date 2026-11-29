import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { isEqualApprox4D } from "./is-equal-approx-4d.js";

describe("isEqualApprox4D", () => {
  test("checks component-wise equality within epsilon", () => {
    expect(
      isEqualApprox4D([1.0001, 2.0001, 3.0001, 4.0001], { x: 1.0002, y: 2.0002, z: 3.0002, w: 4.0002 }, 0.001),
    ).toBe(true);
    expect(isEqualApprox4D(new Vec4(1.0001, 2.0001, 3.0001, 4.0001), [1.0002, 2.0002, 3.0002, 4.0002], 0.00001)).toBe(
      false,
    );
    expect(isEqualApprox4D([1, 2, 3, 4], [1 + Number.EPSILON, 2, 3, 4])).toBe(true);
    expect(isEqualApprox4D([1, 2, 3, 4], [1, 2, 3, 4 + Number.EPSILON * 8])).toBe(false);
  });
});
