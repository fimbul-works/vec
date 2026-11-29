import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { setMagnitude3D } from "./set-magnitude-3d.js";

describe("setMagnitude3D", () => {
  test("adjusts magnitude while preserving direction", () => {
    const res = setMagnitude3D([3, 4, 12], 26);

    expect(res).toBeInstanceOf(Vec3);
    expect(res.x).toBeCloseTo(6);
    expect(res.y).toBeCloseTo(8);
    expect(res.z).toBeCloseTo(24);
    expect(setMagnitude3D([0, 0, 0], 10).xyz).toEqual([0, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec3(3, 4, 0);
    expect(setMagnitude3D(v, 15, v)).toBe(v);
    expect(v.x).toBeCloseTo(9);
    expect(v.y).toBeCloseTo(12);
    expect(v.z).toBeCloseTo(0);
  });
});
