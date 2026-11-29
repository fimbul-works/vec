import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { lookAt4D } from "./look-at-4d.js";

describe("lookAt4D", () => {
  test("points towards target preserving magnitude", () => {
    const res = lookAt4D([5, 0, 0, 0], [0, 3, 0, 0]);
    expect(res).toBeInstanceOf(Vec4);
    expect(res.x).toBeCloseTo(0);
    expect(res.y).toBeCloseTo(5);
    expect(res.z).toBeCloseTo(0);
    expect(res.w).toBeCloseTo(0);
    expect(lookAt4D([5, 0, 0, 0], [0, 0, 0, 0]).xyzw).toEqual([0, 0, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec4(5, 0, 0, 0);
    expect(lookAt4D(v, [0, 0, 0, 4], v)).toBe(v);
    expect(v.x).toBeCloseTo(0);
    expect(v.y).toBeCloseTo(0);
    expect(v.z).toBeCloseTo(0);
    expect(v.w).toBeCloseTo(5);
  });
});
