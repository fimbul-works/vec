import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { rotateY3D } from "./rotate-y-3d.js";

describe("rotateY3D", () => {
  test("rotates around y-axis", () => {
    const res = rotateY3D([1, 0, 0], Math.PI / 2);
    expect(res).toBeInstanceOf(Vec3);
    expect(res.x).toBeCloseTo(0);
    expect(res.y).toBeCloseTo(0);
    expect(res.z).toBeCloseTo(-1);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec3(1, 0, 0);
    expect(rotateY3D(v, Math.PI / 2, v)).toBe(v);
    expect(v.x).toBeCloseTo(0);
    expect(v.y).toBeCloseTo(0);
    expect(v.z).toBeCloseTo(-1);
  });
});
