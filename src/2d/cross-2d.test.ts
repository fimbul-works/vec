import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { cross2D } from "./cross-2d.js";

describe("cross2D", () => {
  test("computes 2D cross product for mixed inputs", () => {
    expect(cross2D([3, 4], [2, 1])).toBe(-5);
    expect(cross2D(new Vec2(3, 4), { x: 2, y: 1 })).toBe(-5);
    expect(cross2D(new Float32Array([1, 0]), [0, 1])).toBe(1);
  });
});
