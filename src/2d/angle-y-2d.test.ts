import { describe, expect, test } from "vitest";
import { angleY2D } from "./angle-y-2d.js";
import { Vec2 } from "./classes/vec2.js";

describe("angleY2D", () => {
  test("returns angle in [0, 2π) across all quadrants", () => {
    const samples: Array<[[number, number], number]> = [
      [[0, 1], 0],
      [[-1, 1], Math.PI / 4],
      [[-1, 0], Math.PI / 2],
      [[-1, -1], (3 * Math.PI) / 4],
      [[0, -1], Math.PI],
      [[1, -1], (5 * Math.PI) / 4],
      [[1, 0], (3 * Math.PI) / 2],
      [[1, 1], (7 * Math.PI) / 4],
    ];

    for (const [s, expected] of samples) {
      expect(angleY2D(s)).toBeCloseTo(expected);
      expect(angleY2D(new Vec2(s[0], s[1]))).toBeCloseTo(expected);
      expect(angleY2D(s)).toBeGreaterThanOrEqual(0);
      expect(angleY2D(s)).toBeLessThan(Math.PI * 2);
    }
  });
});
