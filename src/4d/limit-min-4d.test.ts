import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { limitMin4D } from "./limit-min-4d.js";

describe("limitMin4D", () => {
  test("limits minimum magnitude", () => {
    const limited = limitMin4D([0.5, 1, 1, 2], 5);
    expect(limited).toBeInstanceOf(Vec4);
    expect(limited.x).toBeCloseTo(1);
    expect(limited.y).toBeCloseTo(2);
    expect(limited.z).toBeCloseTo(2);
    expect(limited.w).toBeCloseTo(4);

    expect(limitMin4D([1, 2, 2, 4], 2).xyzw).toEqual([1, 2, 2, 4]);
    expect(limitMin4D([0, 0, 0, 0], 5).xyzw).toEqual([0, 0, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec4(0.5, 1, 1, 2);
    expect(limitMin4D(v, 5, v)).toBe(v);
    expect(v.x).toBeCloseTo(1);
    expect(v.y).toBeCloseTo(2);
    expect(v.z).toBeCloseTo(2);
    expect(v.w).toBeCloseTo(4);
  });
});
