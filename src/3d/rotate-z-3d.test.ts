import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { rotateZ3D } from "./rotate-z-3d.js";

describe("rotateZ3D", () => {
  test("rotates around z-axis", () => {
    const res = rotateZ3D([1, 0, 5], Math.PI / 2);
    expect(res).toBeInstanceOf(Vec3);
    expect(res.x).toBeCloseTo(0);
    expect(res.y).toBeCloseTo(1);
    expect(res.z).toBeCloseTo(5);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec3(1, 0, 5);
    expect(rotateZ3D(v, Math.PI / 2, v)).toBe(v);
    expect(v.x).toBeCloseTo(0);
    expect(v.y).toBeCloseTo(1);
    expect(v.z).toBeCloseTo(5);
  });
});
