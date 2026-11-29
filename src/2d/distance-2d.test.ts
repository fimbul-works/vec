import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { distance2D } from "./distance-2d.js";

describe("distance2D", () => {
  test("computes Euclidean distance for mixed inputs", () => {
    expect(distance2D([0, 0], [3, 4])).toBe(5);
    expect(distance2D(new Vec2(1, 2), { x: 4, y: 6 })).toBe(5);
    expect(distance2D(new Float32Array([3, 4]), [3, 4])).toBe(0);
  });
});
