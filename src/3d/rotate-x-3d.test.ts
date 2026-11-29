import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { rotateX3D } from "./rotate-x-3d.js";

describe("rotateX3D", () => {
  test("rotates around x-axis", () => {
    const res = rotateX3D([0, 1, 0], Math.PI / 2);
    expect(res).toBeInstanceOf(Vec3);
    expect(res.x).toBeCloseTo(0);
    expect(res.y).toBeCloseTo(0);
    expect(res.z).toBeCloseTo(1);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec3(0, 1, 0);
    expect(rotateX3D(v, Math.PI / 2, v)).toBe(v);
    expect(v.x).toBeCloseTo(0);
    expect(v.y).toBeCloseTo(0);
    expect(v.z).toBeCloseTo(1);
  });
});
