import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { lerp2D } from "./lerp-2d.js";

describe("lerp2D", () => {
  test("interpolates unclamped", () => {
    const res = lerp2D([0, 0], [4, 8], 0.5);
    expect(res).toBeInstanceOf(Vec2);
    expect(res.xy).toEqual([2, 4]);
    expect(lerp2D([0, 0], [4, 8], 1.5).xy).toEqual([6, 12]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec2(0, 0);
    expect(lerp2D(v, { x: 4, y: 8 }, 0.5, v)).toBe(v);
    expect(v.xy).toEqual([2, 4]);
  });
});
