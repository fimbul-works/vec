import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { zero4D } from "./zero-4d.js";

describe("zero4D", () => {
  test("creates (0, 0, 0, 0) Vec4 or zeroes explicit out", () => {
    const z = zero4D();
    expect(z).toBeInstanceOf(Vec4);
    expect(z.xyzw).toEqual([0, 0, 0, 0]);

    const tuple: [number, number, number, number] = [9, 9, 9, 9];
    expect(zero4D(tuple)).toBe(tuple);
    expect(tuple).toEqual([0, 0, 0, 0]);

    const v = new Vec4(1, 2, 3, 4);
    expect(zero4D(v)).toBe(v);
    expect(v.xyzw).toEqual([0, 0, 0, 0]);
  });
});
