import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { isZero2D } from "./is-zero-2d.js";

describe("isZero2D", () => {
  test("checks exact zero across mixed inputs", () => {
    expect(isZero2D([0, 0])).toBe(true);
    expect(isZero2D({ x: 0, y: 0 })).toBe(true);
    expect(isZero2D(new Vec2(0, 0))).toBe(true);
    expect(isZero2D(new Float32Array([0, 0]))).toBe(true);
    expect(isZero2D([0, 0.0001])).toBe(false);
    expect(isZero2D([1, 0])).toBe(false);
  });
});
