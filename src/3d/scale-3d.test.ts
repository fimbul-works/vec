import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { scale3D } from "./scale-3d.js";

describe("scale3D", () => {
  test("allocates a new Vec3 without mutating input", () => {
    const a = new Vec3(2, 3, 4);
    const res = scale3D(a, 2.5);

    expect(res).toBeInstanceOf(Vec3);
    expect(res.xyz).toEqual([5, 7.5, 10]);
    expect(a.xyz).toEqual([2, 3, 4]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out: [number, number, number] = [0, 0, 0];
    expect(scale3D({ x: 3, y: -4, z: 5 }, 2, out)).toBe(out);
    expect(out).toEqual([6, -8, 10]);

    const v = new Vec3(1, 2, 3);
    expect(scale3D(v, 3, v)).toBe(v);
    expect(v.xyz).toEqual([3, 6, 9]);
  });
});
