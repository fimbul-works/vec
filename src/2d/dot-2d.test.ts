import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { dot2D } from "./dot-2d.js";

describe("dot2D", () => {
  test("computes dot product for mixed inputs", () => {
    expect(dot2D([3, 4], [2, 1])).toBe(10);
    expect(dot2D(new Vec2(3, 4), { x: 2, y: 1 })).toBe(10);
    expect(dot2D(new Float32Array([1, 0]), [0, 1])).toBe(0);
  });
});
