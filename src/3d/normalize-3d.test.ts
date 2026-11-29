import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { normalize3D } from "./normalize-3d.js";

describe("normalize3D", () => {
  test("allocates a new normalized Vec3", () => {
    const res = normalize3D([3, 4, 12]);

    expect(res).toBeInstanceOf(Vec3);
    expect(res.x).toBeCloseTo(3 / 13);
    expect(res.y).toBeCloseTo(4 / 13);
    expect(res.z).toBeCloseTo(12 / 13);
    expect(res.magnitude).toBeCloseTo(1);
    expect(normalize3D([0, 0, 0]).xyz).toEqual([0, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec3(3, 4, 12);
    expect(normalize3D(v, v)).toBe(v);
    expect(v.x).toBeCloseTo(3 / 13);
    expect(v.y).toBeCloseTo(4 / 13);
    expect(v.z).toBeCloseTo(12 / 13);

    const out: [number, number, number] = [9, 9, 9];
    expect(normalize3D({ x: 0, y: 0, z: 0 }, out)).toEqual([0, 0, 0]);
  });
});
