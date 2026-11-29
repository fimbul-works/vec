import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { rotateZAround3D } from "./rotate-z-around-3d.js";

describe("rotateZAround3D", () => {
  test("rotates around z-axis pivot", () => {
    const res = rotateZAround3D([2, 0, 5], Math.PI / 2, [1, 0, 0]);
    expect(res).toBeInstanceOf(Vec3);
    expect(res.x).toBeCloseTo(1);
    expect(res.y).toBeCloseTo(1);
    expect(res.z).toBeCloseTo(5);
  });

  test("writes into explicit out and handles aliasing (including v === axis === out)", () => {
    const v = new Vec3(2, 0, 5);
    expect(rotateZAround3D(v, Math.PI / 2, [1, 0, 0], v)).toBe(v);
    expect(v.x).toBeCloseTo(1);
    expect(v.y).toBeCloseTo(1);
    expect(v.z).toBeCloseTo(5);

    const same = new Vec3(2, 3, 4);
    expect(rotateZAround3D(same, Math.PI / 2, same, same)).toBe(same);
    expect(same.x).toBeCloseTo(2);
    expect(same.y).toBeCloseTo(3);
    expect(same.z).toBeCloseTo(4);
  });
});
