import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { distanceMinkowski2D } from "./distance-minkowski-2d.js";

describe("distanceMinkowski2D", () => {
  test("computes Minkowski distance for mixed inputs", () => {
    expect(distanceMinkowski2D([0, 0], [3, 4], 2)).toBeCloseTo(5);
    expect(distanceMinkowski2D(new Vec2(0, 0), { x: 3, y: 4 }, 3)).toBeCloseTo((27 + 64) ** (1 / 3));
    expect(distanceMinkowski2D(new Float32Array([1, 2]), [4, 6], 1)).toBeCloseTo(7);
  });
});
