import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { isInfinite4D } from "./is-infinite-4d.js";

describe("isInfinite4D", () => {
  test("detects positive and negative infinity in any component", () => {
    expect(isInfinite4D([Number.POSITIVE_INFINITY, 0, 0, 0])).toBe(true);
    expect(isInfinite4D({ x: 0, y: Number.NEGATIVE_INFINITY, z: 0, w: 0 })).toBe(true);
    expect(isInfinite4D(new Vec4(0, 0, Number.POSITIVE_INFINITY, 1))).toBe(true);
    expect(isInfinite4D(new Float64Array([1, 2, 3, Number.NEGATIVE_INFINITY]))).toBe(true);
    expect(isInfinite4D([1, 2, 3, 4])).toBe(false);
    expect(isInfinite4D([Number.NaN, 0, 0, 0])).toBe(false);
  });
});
