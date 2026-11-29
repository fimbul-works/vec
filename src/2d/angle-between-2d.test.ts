import { describe, expect, test } from "vitest";
import { angleBetween2D } from "./angle-between-2d.js";
import { Vec2 } from "./classes/vec2.js";

describe("angleBetween2D", () => {
  test("computes signed angle between vectors", () => {
    expect(angleBetween2D([1, 0], [0, 1])).toBeCloseTo(Math.PI / 2);
    expect(Math.abs(angleBetween2D(new Vec2(1, 0), { x: -1, y: 0 }))).toBeCloseTo(Math.PI);
    expect(angleBetween2D(new Float32Array([0, 1]), [1, 0])).toBeCloseTo(-Math.PI / 2);
  });
});
