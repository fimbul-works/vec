import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { rotateYAround3D } from "./rotate-y-around-3d.js";

describe("rotateYAround3D", () => {
  test("rotates around y-axis pivot", () => {
    const res = rotateYAround3D([2, 3, 0], Math.PI / 2, [1, 0, 0]);
    expect(res).toBeInstanceOf(Vec3);
    expect(res.x).toBeCloseTo(1);
    expect(res.y).toBeCloseTo(3);
    expect(res.z).toBeCloseTo(-1);
  });

  test("writes into explicit out and handles aliasing (including v === axis === out)", () => {
    const v = new Vec3(2, 3, 0);
    expect(rotateYAround3D(v, Math.PI / 2, [1, 0, 0], v)).toBe(v);
    expect(v.x).toBeCloseTo(1);
    expect(v.y).toBeCloseTo(3);
    expect(v.z).toBeCloseTo(-1);

    const same = new Vec3(2, 3, 4);
    expect(rotateYAround3D(same, Math.PI / 2, same, same)).toBe(same);
    expect(same.x).toBeCloseTo(2);
    expect(same.y).toBeCloseTo(3);
    expect(same.z).toBeCloseTo(4);
  });
});
