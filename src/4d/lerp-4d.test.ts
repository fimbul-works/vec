import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { lerp4D } from "./lerp-4d.js";

describe("lerp4D", () => {
  test("interpolates unclamped", () => {
    const res = lerp4D([0, 0, 0, 0], [4, 8, 12, 16], 0.5);
    expect(res).toBeInstanceOf(Vec4);
    expect(res.xyzw).toEqual([2, 4, 6, 8]);
    expect(lerp4D([0, 0, 0, 0], [4, 8, 12, 16], 1.5).xyzw).toEqual([6, 12, 18, 24]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec4(0, 0, 0, 0);
    expect(lerp4D(v, { x: 4, y: 8, z: 12, w: 16 }, 0.5, v)).toBe(v);
    expect(v.xyzw).toEqual([2, 4, 6, 8]);
  });
});
