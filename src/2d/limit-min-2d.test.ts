import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { limitMin2D } from "./limit-min-2d.js";

describe("limitMin2D", () => {
  test("limits minimum magnitude", () => {
    const limited = limitMin2D([1.5, 2], 5);
    expect(limited).toBeInstanceOf(Vec2);
    expect(limited.x).toBeCloseTo(3);
    expect(limited.y).toBeCloseTo(4);

    expect(limitMin2D([3, 4], 2).xy).toEqual([3, 4]);
    expect(limitMin2D([0, 0], 5).xy).toEqual([0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec2(1.5, 2);
    expect(limitMin2D(v, 5, v)).toBe(v);
    expect(v.x).toBeCloseTo(3);
    expect(v.y).toBeCloseTo(4);
  });
});
