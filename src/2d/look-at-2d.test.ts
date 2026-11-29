import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { lookAt2D } from "./look-at-2d.js";

describe("lookAt2D", () => {
  test("points towards target preserving magnitude", () => {
    const res = lookAt2D([5, 0], [0, 3]);
    expect(res).toBeInstanceOf(Vec2);
    expect(res.x).toBeCloseTo(0);
    expect(res.y).toBeCloseTo(5);
    expect(lookAt2D([5, 0], [0, 0]).xy).toEqual([0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec2(5, 0);
    expect(lookAt2D(v, [0, 3], v)).toBe(v);
    expect(v.x).toBeCloseTo(0);
    expect(v.y).toBeCloseTo(5);
  });
});
