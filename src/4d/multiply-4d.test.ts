import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { multiply4D } from "./multiply-4d.js";

describe("multiply4D", () => {
  test("allocates a new Vec4 without mutating inputs", () => {
    const a: [number, number, number, number] = [2, 3, 4, 5];
    const b = new Vec4(6, -7, 8, -9);
    const res = multiply4D(a, b);

    expect(res).toBeInstanceOf(Vec4);
    expect(res.xyzw).toEqual([12, -21, 32, -45]);
    expect(a).toEqual([2, 3, 4, 5]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out = new Float32Array(4);
    expect(multiply4D({ x: 2, y: 3, z: 4, w: 5 }, [6, 7, 8, 9], out)).toBe(out);
    expect([...out]).toEqual([12, 21, 32, 45]);

    const v = new Vec4(2, 3, 4, 5);
    expect(multiply4D(v, v, v)).toBe(v);
    expect(v.xyzw).toEqual([4, 9, 16, 25]);
  });
});
