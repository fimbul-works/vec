import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { isNaN2D } from "./is-nan-2d.js";

describe("isNaN2D", () => {
  test("detects NaN in either component", () => {
    expect(isNaN2D([Number.NaN, 0])).toBe(true);
    expect(isNaN2D({ x: 0, y: Number.NaN })).toBe(true);
    expect(isNaN2D(new Vec2(Number.NaN, 1))).toBe(true);
    expect(isNaN2D(new Float32Array([1, Number.NaN]))).toBe(true);
    expect(isNaN2D([1, 2])).toBe(false);
    expect(isNaN2D([Number.POSITIVE_INFINITY, 0])).toBe(false);
  });
});
