import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { distanceSq2D } from "./distance-sq-2d.js";

describe("distanceSq2D", () => {
  test("computes squared Euclidean distance for mixed inputs", () => {
    expect(distanceSq2D([0, 0], [3, 4])).toBe(25);
    expect(distanceSq2D(new Vec2(1, 2), { x: 4, y: 6 })).toBe(25);
    expect(distanceSq2D(new Float32Array([3, 4]), [3, 4])).toBe(0);
  });
});
