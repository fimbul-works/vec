import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { isEqual2D } from "./is-equal-2d.js";

describe("isEqual2D", () => {
  test("checks strict component equality across mixed inputs", () => {
    expect(isEqual2D([3, 4], { x: 3, y: 4 })).toBe(true);
    expect(isEqual2D(new Vec2(3, 4), new Float32Array([3, 4]))).toBe(true);
    expect(isEqual2D([3, 4], [3, 5])).toBe(false);
    expect(isEqual2D([3, 4], [4, 4])).toBe(false);
  });
});
