import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { divide4D } from "./divide-4d.js";

describe("divide4D", () => {
  test("allocates a new Vec4 without mutating inputs", () => {
    const a: [number, number, number, number] = [8, 15, 24, 35];
    const res = divide4D(a, [2, 3, 4, 5]);

    expect(res).toBeInstanceOf(Vec4);
    expect(res.xyzw).toEqual([4, 5, 6, 7]);
    expect(a).toEqual([8, 15, 24, 35]);
  });

  test("uses standard JS division for zero divisors", () => {
    expect(divide4D([5, 10, 15, 20], [0, 2, 3, 4]).xyzw).toEqual([Number.POSITIVE_INFINITY, 5, 5, 5]);
    expect(divide4D([-5, 10, 15, 20], [0, 2, 3, 4]).xyzw).toEqual([Number.NEGATIVE_INFINITY, 5, 5, 5]);
    expect(Number.isNaN(divide4D([0, 10, 15, 20], [0, 2, 3, 4]).x)).toBe(true);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out = { x: 0, y: 0, z: 0, w: 0 };
    expect(divide4D(new Vec4(8, 15, 24, 35), { x: 2, y: 3, z: 4, w: 5 }, out)).toBe(out);
    expect(out).toEqual({ x: 4, y: 5, z: 6, w: 7 });

    const v = new Vec4(4, 9, 16, 25);
    expect(divide4D(v, v, v)).toBe(v);
    expect(v.xyzw).toEqual([1, 1, 1, 1]);
  });
});
