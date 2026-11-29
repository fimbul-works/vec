import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { magnitude2D } from "./magnitude-2d.js";

describe("magnitude2D", () => {
  test("computes vector magnitude for mixed inputs", () => {
    expect(magnitude2D([3, 4])).toBe(5);
    expect(magnitude2D(new Vec2(3, 4))).toBe(5);
    expect(magnitude2D({ x: 6, y: 8 })).toBe(10);
    expect(magnitude2D(new Float32Array([0, 0]))).toBe(0);
  });
});
