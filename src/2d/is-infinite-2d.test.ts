import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { isInfinite2D } from "./is-infinite-2d.js";

describe("isInfinite2D", () => {
  test("detects positive and negative infinity in either component", () => {
    expect(isInfinite2D([Number.POSITIVE_INFINITY, 0])).toBe(true);
    expect(isInfinite2D({ x: 0, y: Number.NEGATIVE_INFINITY })).toBe(true);
    expect(isInfinite2D(new Vec2(Number.NEGATIVE_INFINITY, 1))).toBe(true);
    expect(isInfinite2D(new Float64Array([1, Number.POSITIVE_INFINITY]))).toBe(true);
    expect(isInfinite2D([1, 2])).toBe(false);
    expect(isInfinite2D([Number.NaN, 0])).toBe(false);
  });
});
