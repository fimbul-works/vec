import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { lookAt3D } from "./look-at-3d.js";

describe("lookAt3D", () => {
  test("points towards target preserving magnitude", () => {
    const res = lookAt3D([5, 0, 0], [0, 3, 0]);
    expect(res).toBeInstanceOf(Vec3);
    expect(res.x).toBeCloseTo(0);
    expect(res.y).toBeCloseTo(5);
    expect(res.z).toBeCloseTo(0);
    expect(lookAt3D([5, 0, 0], [0, 0, 0]).xyz).toEqual([0, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec3(5, 0, 0);
    expect(lookAt3D(v, [0, 0, 4], v)).toBe(v);
    expect(v.x).toBeCloseTo(0);
    expect(v.y).toBeCloseTo(0);
    expect(v.z).toBeCloseTo(5);
  });
});
