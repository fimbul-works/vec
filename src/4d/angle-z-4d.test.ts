import { describe, expect, test } from "vitest";
import { angleZ4D } from "./angle-z-4d.js";
import { Vec4 } from "./classes/vec4.js";

describe("angleZ4D", () => {
  test("returns angle with positive z-axis", () => {
    expect(angleZ4D([0, 0, 1, 0])).toBeCloseTo(0);
    expect(angleZ4D([1, 0, 0, 0])).toBeCloseTo(Math.PI / 2);
    expect(angleZ4D([0, 0, 0, 1])).toBeCloseTo(Math.PI / 2);
    expect(angleZ4D(new Vec4(0, 0, -1, 0))).toBeCloseTo(Math.PI);
    expect(angleZ4D([1, 1, 1, 1])).toBeCloseTo(Math.PI / 3);
  });
});
