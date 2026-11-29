import { describe, expect, test } from "vitest";
import { angleY4D } from "./angle-y-4d.js";
import { Vec4 } from "./classes/vec4.js";

describe("angleY4D", () => {
  test("returns angle with positive y-axis", () => {
    expect(angleY4D([0, 1, 0, 0])).toBeCloseTo(0);
    expect(angleY4D([1, 0, 0, 0])).toBeCloseTo(Math.PI / 2);
    expect(angleY4D([0, 0, 0, 1])).toBeCloseTo(Math.PI / 2);
    expect(angleY4D(new Vec4(0, -1, 0, 0))).toBeCloseTo(Math.PI);
    expect(angleY4D([1, 1, 1, 1])).toBeCloseTo(Math.PI / 3);
  });
});
