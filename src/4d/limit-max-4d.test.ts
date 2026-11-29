import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { limitMax4D } from "./limit-max-4d.js";

describe("limitMax4D", () => {
  test("limits maximum magnitude", () => {
    const limited = limitMax4D([2, 4, 4, 8], 5);
    expect(limited).toBeInstanceOf(Vec4);
    expect(limited.x).toBeCloseTo(1);
    expect(limited.y).toBeCloseTo(2);
    expect(limited.z).toBeCloseTo(2);
    expect(limited.w).toBeCloseTo(4);

    expect(limitMax4D([1, 2, 2, 4], 10).xyzw).toEqual([1, 2, 2, 4]);
    expect(limitMax4D([0, 0, 0, 0], 5).xyzw).toEqual([0, 0, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec4(2, 4, 4, 8);
    expect(limitMax4D(v, 5, v)).toBe(v);
    expect(v.x).toBeCloseTo(1);
    expect(v.y).toBeCloseTo(2);
    expect(v.z).toBeCloseTo(2);
    expect(v.w).toBeCloseTo(4);
  });
});
