import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { setMagnitude4D } from "./set-magnitude-4d.js";

describe("setMagnitude4D", () => {
  test("adjusts magnitude while preserving direction", () => {
    const res = setMagnitude4D([1, 2, 2, 4], 10);

    expect(res).toBeInstanceOf(Vec4);
    expect(res.x).toBeCloseTo(2);
    expect(res.y).toBeCloseTo(4);
    expect(res.z).toBeCloseTo(4);
    expect(res.w).toBeCloseTo(8);
    expect(setMagnitude4D([0, 0, 0, 0], 10).xyzw).toEqual([0, 0, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec4(1, 2, 2, 4);
    expect(setMagnitude4D(v, 15, v)).toBe(v);
    expect(v.x).toBeCloseTo(3);
    expect(v.y).toBeCloseTo(6);
    expect(v.z).toBeCloseTo(6);
    expect(v.w).toBeCloseTo(12);
  });
});
