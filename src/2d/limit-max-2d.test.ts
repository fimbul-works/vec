import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { limitMax2D } from "./limit-max-2d.js";

describe("limitMax2D", () => {
  test("limits maximum magnitude", () => {
    const limited = limitMax2D([6, 8], 5);
    expect(limited).toBeInstanceOf(Vec2);
    expect(limited.x).toBeCloseTo(3);
    expect(limited.y).toBeCloseTo(4);

    expect(limitMax2D([3, 4], 10).xy).toEqual([3, 4]);
    expect(limitMax2D([0, 0], 5).xy).toEqual([0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec2(6, 8);
    expect(limitMax2D(v, 5, v)).toBe(v);
    expect(v.x).toBeCloseTo(3);
    expect(v.y).toBeCloseTo(4);
  });
});
