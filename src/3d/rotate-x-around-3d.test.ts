import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { rotateXAround3D } from "./rotate-x-around-3d.js";

describe("rotateXAround3D", () => {
  test("rotates around x-axis pivot", () => {
    const res = rotateXAround3D([3, 2, 0], Math.PI / 2, [0, 1, 0]);
    expect(res).toBeInstanceOf(Vec3);
    expect(res.x).toBeCloseTo(3);
    expect(res.y).toBeCloseTo(1);
    expect(res.z).toBeCloseTo(1);
  });

  test("writes into explicit out and handles aliasing (including v === axis === out)", () => {
    const v = new Vec3(3, 2, 0);
    expect(rotateXAround3D(v, Math.PI / 2, [0, 1, 0], v)).toBe(v);
    expect(v.x).toBeCloseTo(3);
    expect(v.y).toBeCloseTo(1);
    expect(v.z).toBeCloseTo(1);

    const same = new Vec3(2, 3, 4);
    expect(rotateXAround3D(same, Math.PI / 2, same, same)).toBe(same);
    expect(same.x).toBeCloseTo(2);
    expect(same.y).toBeCloseTo(3);
    expect(same.z).toBeCloseTo(4);
  });
});
