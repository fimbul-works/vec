import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { copy3D } from "./copy-3d.js";

describe("copy3D", () => {
  test("copies source components into target and returns target", () => {
    const target = new Vec3();
    expect(copy3D(target, [7, 8, 9])).toBe(target);
    expect(target.xyz).toEqual([7, 8, 9]);

    const tupleOut: [number, number, number] = [0, 0, 0];
    expect(copy3D(tupleOut, { x: 10, y: 11, z: 12 })).toBe(tupleOut);
    expect(tupleOut).toEqual([10, 11, 12]);
  });

  test("handles aliasing when target and source are the same", () => {
    const v = new Vec3(3, 4, 5);
    expect(copy3D(v, v)).toBe(v);
    expect(v.xyz).toEqual([3, 4, 5]);
  });
});
