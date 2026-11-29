import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { scale4D } from "./scale-4d.js";

describe("scale4D", () => {
  test("allocates a new Vec4 without mutating input", () => {
    const a = new Vec4(2, 3, 4, 5);
    const res = scale4D(a, 2.5);

    expect(res).toBeInstanceOf(Vec4);
    expect(res.xyzw).toEqual([5, 7.5, 10, 12.5]);
    expect(a.xyzw).toEqual([2, 3, 4, 5]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out: [number, number, number, number] = [0, 0, 0, 0];
    expect(scale4D({ x: 3, y: -4, z: 5, w: -6 }, 2, out)).toBe(out);
    expect(out).toEqual([6, -8, 10, -12]);

    const v = new Vec4(1, 2, 3, 4);
    expect(scale4D(v, 3, v)).toBe(v);
    expect(v.xyzw).toEqual([3, 6, 9, 12]);
  });
});
