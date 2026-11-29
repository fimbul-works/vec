import { describe, expect, test } from "vitest";
import { clamp3D } from "./clamp-3d.js";
import { Vec3 } from "./classes/vec3.js";

describe("clamp3D", () => {
  test("clamps magnitude between min and max", () => {
    const v: [number, number, number] = [3, 4, 0];
    expect(clamp3D(v, 2, 10)).toBeInstanceOf(Vec3);
    expect(clamp3D(v, 2, 10).xyz).toEqual([3, 4, 0]);

    const up = clamp3D(v, 6, 10);
    expect(up.x).toBeCloseTo(3.6);
    expect(up.y).toBeCloseTo(4.8);
    expect(up.z).toBeCloseTo(0);

    const down = clamp3D([12, 16, 0], 2, 10);
    expect(down.x).toBeCloseTo(6);
    expect(down.y).toBeCloseTo(8);
    expect(down.z).toBeCloseTo(0);

    expect(clamp3D([0, 0, 0], 2, 10).xyz).toEqual([0, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec3(6, 8, 0);
    expect(clamp3D(v, 1, 5, v)).toBe(v);
    expect(v.x).toBeCloseTo(3);
    expect(v.y).toBeCloseTo(4);
    expect(v.z).toBeCloseTo(0);
  });
});
