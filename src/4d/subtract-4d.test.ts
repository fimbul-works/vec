import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { subtract4D } from "./subtract-4d.js";

describe("subtract4D", () => {
  test("allocates a new Vec4 without mutating inputs", () => {
    const a = { x: 5, y: 7, z: 9, w: 11 };
    const b: [number, number, number, number] = [2, 3, 4, 5];
    const res = subtract4D(a, b);

    expect(res).toBeInstanceOf(Vec4);
    expect(res.xyzw).toEqual([3, 4, 5, 6]);
    expect(a).toEqual({ x: 5, y: 7, z: 9, w: 11 });
  });

  test("writes into explicit out and handles aliasing", () => {
    const out: [number, number, number, number] = [0, 0, 0, 0];
    expect(subtract4D(new Vec4(5, 7, 9, 11), { x: 2, y: 3, z: 4, w: 5 }, out)).toBe(out);
    expect(out).toEqual([3, 4, 5, 6]);

    const v = new Vec4(3, 4, 5, 6);
    expect(subtract4D(v, v, v)).toBe(v);
    expect(v.xyzw).toEqual([0, 0, 0, 0]);
  });
});
