import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { scale2D } from "./scale-2d.js";

describe("scale2D", () => {
  test("allocates a new Vec2 without mutating input", () => {
    const a = new Vec2(3, 4);
    const res = scale2D(a, 2.5);

    expect(res).toBeInstanceOf(Vec2);
    expect(res.xy).toEqual([7.5, 10]);
    expect(a.xy).toEqual([3, 4]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out: [number, number] = [0, 0];
    expect(scale2D({ x: 3, y: -4 }, 2, out)).toBe(out);
    expect(out).toEqual([6, -8]);

    const v = new Vec2(3, 4);
    expect(scale2D(v, 3, v)).toBe(v);
    expect(v.xy).toEqual([9, 12]);
  });
});
