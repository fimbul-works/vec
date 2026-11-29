import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { distanceManhattan2D } from "./distance-manhattan-2d.js";

describe("distanceManhattan2D", () => {
  test("computes Manhattan distance for mixed inputs", () => {
    expect(distanceManhattan2D([0, 0], [3, 4])).toBe(7);
    expect(distanceManhattan2D(new Vec2(1, 2), { x: 4, y: 6 })).toBe(7);
    expect(distanceManhattan2D(new Float32Array([3, 4]), [3, 4])).toBe(0);
  });
});
