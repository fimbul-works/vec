import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { rotate2D } from "./rotate-2d.js";

describe("rotate2D", () => {
  test("rotates around origin", () => {
    const res = rotate2D([1, 0], Math.PI / 2);
    expect(res).toBeInstanceOf(Vec2);
    expect(res.x).toBeCloseTo(0);
    expect(res.y).toBeCloseTo(1);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec2(1, 0);
    expect(rotate2D(v, Math.PI / 2, v)).toBe(v);
    expect(v.x).toBeCloseTo(0);
    expect(v.y).toBeCloseTo(1);
  });
});
