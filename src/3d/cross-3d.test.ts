import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { cross3D } from "./cross-3d.js";

describe("cross3D", () => {
  test("computes cross product without mutating inputs", () => {
    const a: [number, number, number] = [2, 3, 4];
    const b: [number, number, number] = [5, 6, 7];
    const res = cross3D(a, b);

    expect(res).toBeInstanceOf(Vec3);
    expect(res.xyz).toEqual([-3, 6, -3]);
    expect(cross3D([1, 0, 0], [0, 1, 0]).xyz).toEqual([0, 0, 1]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec3(1, 0, 0);
    expect(cross3D(v, { x: 0, y: 1, z: 0 }, v)).toBe(v);
    expect(v.xyz).toEqual([0, 0, 1]);

    const a = new Vec3(2, 3, 4);
    expect(cross3D(a, a, a)).toBe(a);
    expect(a.xyz).toEqual([0, 0, 0]);
  });
});
