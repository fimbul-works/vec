import { describe, expect, test } from "vitest";
import { clamp2D } from "./clamp-2d.js";
import { Vec2 } from "./classes/vec2.js";

describe("clamp2D", () => {
  test("clamps magnitude between min and max", () => {
    const v: [number, number] = [3, 4];
    expect(clamp2D(v, 2, 10)).toBeInstanceOf(Vec2);
    expect(clamp2D(v, 2, 10).xy).toEqual([3, 4]);

    const up = clamp2D(v, 6, 10);
    expect(up.x).toBeCloseTo(3.6);
    expect(up.y).toBeCloseTo(4.8);

    const down = clamp2D([12, 16], 2, 10);
    expect(down.x).toBeCloseTo(6);
    expect(down.y).toBeCloseTo(8);

    expect(clamp2D([0, 0], 2, 10).xy).toEqual([0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec2(6, 8);
    expect(clamp2D(v, 1, 5, v)).toBe(v);
    expect(v.x).toBeCloseTo(3);
    expect(v.y).toBeCloseTo(4);
  });
});
