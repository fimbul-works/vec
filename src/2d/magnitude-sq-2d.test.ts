import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { magnitudeSq2D } from "./magnitude-sq-2d.js";

describe("magnitudeSq2D", () => {
  test("computes squared magnitude for mixed inputs", () => {
    expect(magnitudeSq2D([3, 4])).toBe(25);
    expect(magnitudeSq2D(new Vec2(3, 4))).toBe(25);
    expect(magnitudeSq2D({ x: 6, y: 8 })).toBe(100);
    expect(magnitudeSq2D(new Float32Array([0, 0]))).toBe(0);
  });
});
