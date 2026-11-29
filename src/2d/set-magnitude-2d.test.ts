import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { setMagnitude2D } from "./set-magnitude-2d.js";

describe("setMagnitude2D", () => {
  test("adjusts magnitude while preserving direction", () => {
    const res = setMagnitude2D([3, 4], 10);

    expect(res).toBeInstanceOf(Vec2);
    expect(res.x).toBeCloseTo(6);
    expect(res.y).toBeCloseTo(8);
    expect(setMagnitude2D([0, 0], 10).xy).toEqual([0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec2(3, 4);
    expect(setMagnitude2D(v, 15, v)).toBe(v);
    expect(v.x).toBeCloseTo(9);
    expect(v.y).toBeCloseTo(12);
  });
});
