import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { reflect3D } from "./reflect-3d.js";

describe("reflect3D", () => {
  test("reflects across normal without mutating inputs", () => {
    const v: [number, number, number] = [1, 1, 0];
    const res = reflect3D(v, [0, 1, 0]);
    expect(res).toBeInstanceOf(Vec3);
    expect(res.xyz).toEqual([1, -1, 0]);
    expect(v).toEqual([1, 1, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec3(1, 2, 3);
    expect(reflect3D(v, { x: 0, y: 0, z: 1 }, v)).toBe(v);
    expect(v.xyz).toEqual([1, 2, -3]);
  });
});
