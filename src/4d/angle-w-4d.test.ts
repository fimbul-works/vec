import { describe, expect, test } from "vitest";
import { angleW4D } from "./angle-w-4d.js";
import { Vec4 } from "./classes/vec4.js";

describe("angleW4D", () => {
  test("returns angle with positive w-axis", () => {
    expect(angleW4D([0, 0, 0, 1])).toBeCloseTo(0);
    expect(angleW4D([1, 0, 0, 0])).toBeCloseTo(Math.PI / 2);
    expect(angleW4D([0, 1, 0, 0])).toBeCloseTo(Math.PI / 2);
    expect(angleW4D(new Vec4(0, 0, 0, -1))).toBeCloseTo(Math.PI);
    expect(angleW4D([1, 1, 1, 1])).toBeCloseTo(Math.PI / 3);
  });
});
