import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { negate4D } from "./negate-4d.js";

describe("negate4D", () => {
  test("allocates a new Vec4 without mutating input", () => {
    const v: [number, number, number, number] = [3, -4, 5, -6];
    const res = negate4D(v);

    expect(res).toBeInstanceOf(Vec4);
    expect(res.xyzw).toEqual([-3, 4, -5, 6]);
    expect(v).toEqual([3, -4, 5, -6]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out = new Float32Array(4);
    expect(negate4D({ x: 3, y: -4, z: 5, w: -6 }, out)).toBe(out);
    expect([...out]).toEqual([-3, 4, -5, 6]);

    const v = new Vec4(3, -4, 5, -6);
    expect(negate4D(v, v)).toBe(v);
    expect(v.xyzw).toEqual([-3, 4, -5, 6]);
  });
});
