import { describe, expect, test } from "vitest";
import { clamp4D } from "./clamp-4d.js";
import { Vec4 } from "./classes/vec4.js";

describe("clamp4D", () => {
  test("clamps magnitude between min and max", () => {
    const v: [number, number, number, number] = [1, 2, 2, 4];
    expect(clamp4D(v, 2, 10)).toBeInstanceOf(Vec4);
    expect(clamp4D(v, 2, 10).xyzw).toEqual([1, 2, 2, 4]);

    const up = clamp4D(v, 10, 20);
    expect(up.x).toBeCloseTo(2);
    expect(up.y).toBeCloseTo(4);
    expect(up.z).toBeCloseTo(4);
    expect(up.w).toBeCloseTo(8);

    const down = clamp4D([2, 4, 4, 8], 2, 5);
    expect(down.x).toBeCloseTo(1);
    expect(down.y).toBeCloseTo(2);
    expect(down.z).toBeCloseTo(2);
    expect(down.w).toBeCloseTo(4);

    expect(clamp4D([0, 0, 0, 0], 2, 10).xyzw).toEqual([0, 0, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec4(2, 4, 4, 8);
    expect(clamp4D(v, 1, 5, v)).toBe(v);
    expect(v.x).toBeCloseTo(1);
    expect(v.y).toBeCloseTo(2);
    expect(v.z).toBeCloseTo(2);
    expect(v.w).toBeCloseTo(4);
  });
});
