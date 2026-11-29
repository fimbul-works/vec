import { describe, expect, test } from "vitest";
import { add4D } from "./add-4d.js";
import { Vec4 } from "./classes/vec4.js";

describe("add4D", () => {
  test("allocates a new Vec4 without mutating inputs", () => {
    const a = new Vec4(1, 2, 3, 4);
    const b: [number, number, number, number] = [5, -6, 7, -8];
    const res = add4D(a, b);

    expect(res).toBeInstanceOf(Vec4);
    expect(res.xyzw).toEqual([6, -4, 10, -4]);
    expect(a.xyzw).toEqual([1, 2, 3, 4]);
    expect(b).toEqual([5, -6, 7, -8]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out = { x: 0, y: 0, z: 0, w: 0 };
    expect(add4D([1, 2, 3, 4], new Float32Array([5, 6, 7, 8]), out)).toBe(out);
    expect(out).toEqual({ x: 6, y: 8, z: 10, w: 12 });

    const v = new Vec4(1, 2, 3, 4);
    expect(add4D(v, v, v)).toBe(v);
    expect(v.xyzw).toEqual([2, 4, 6, 8]);
  });
});
