import { describe, expect, test } from "vitest";
import { angleX4D } from "./angle-x-4d.js";
import { Vec4 } from "./classes/vec4.js";

describe("angleX4D", () => {
  test("returns angle with positive x-axis", () => {
    expect(angleX4D([1, 0, 0, 0])).toBeCloseTo(0);
    expect(angleX4D([0, 1, 0, 0])).toBeCloseTo(Math.PI / 2);
    expect(angleX4D([0, 0, 0, 1])).toBeCloseTo(Math.PI / 2);
    expect(angleX4D(new Vec4(-1, 0, 0, 0))).toBeCloseTo(Math.PI);
    expect(angleX4D([1, 1, 1, 1])).toBeCloseTo(Math.PI / 3);
  });
});
