import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { divide2D } from "./divide-2d.js";

describe("divide2D", () => {
  test("allocates a new Vec2 without mutating inputs", () => {
    const a: [number, number] = [8, 15];
    const b: [number, number] = [2, 3];
    const res = divide2D(a, b);

    expect(res).toBeInstanceOf(Vec2);
    expect(res.xy).toEqual([4, 5]);
    expect(a).toEqual([8, 15]);
  });

  test("uses standard JS division for zero divisors", () => {
    expect(divide2D([5, 10], [0, 2]).xy).toEqual([Number.POSITIVE_INFINITY, 5]);
    expect(divide2D([-5, 10], [0, 2]).xy).toEqual([Number.NEGATIVE_INFINITY, 5]);
    expect(Number.isNaN(divide2D([0, 10], [0, 2]).x)).toBe(true);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out = { x: 0, y: 0 };
    expect(divide2D(new Vec2(8, 15), { x: 2, y: 3 }, out)).toBe(out);
    expect(out).toEqual({ x: 4, y: 5 });

    const v = new Vec2(4, 9);
    expect(divide2D(v, v, v)).toBe(v);
    expect(v.xy).toEqual([1, 1]);
  });
});
