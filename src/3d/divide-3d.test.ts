import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { divide3D } from "./divide-3d.js";

describe("divide3D", () => {
  test("allocates a new Vec3 without mutating inputs", () => {
    const a: [number, number, number] = [8, 15, 24];
    const res = divide3D(a, [2, 3, 4]);

    expect(res).toBeInstanceOf(Vec3);
    expect(res.xyz).toEqual([4, 5, 6]);
    expect(a).toEqual([8, 15, 24]);
  });

  test("uses standard JS division for zero divisors", () => {
    expect(divide3D([5, 10, 15], [0, 2, 3]).xyz).toEqual([Number.POSITIVE_INFINITY, 5, 5]);
    expect(divide3D([-5, 10, 15], [0, 2, 3]).xyz).toEqual([Number.NEGATIVE_INFINITY, 5, 5]);
    expect(Number.isNaN(divide3D([0, 10, 15], [0, 2, 3]).x)).toBe(true);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out = { x: 0, y: 0, z: 0 };
    expect(divide3D(new Vec3(8, 15, 24), { x: 2, y: 3, z: 4 }, out)).toBe(out);
    expect(out).toEqual({ x: 4, y: 5, z: 6 });

    const v = new Vec3(4, 9, 16);
    expect(divide3D(v, v, v)).toBe(v);
    expect(v.xyz).toEqual([1, 1, 1]);
  });
});
