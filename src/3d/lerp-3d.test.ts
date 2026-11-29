import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { lerp3D } from "./lerp-3d.js";

describe("lerp3D", () => {
  test("interpolates unclamped", () => {
    const res = lerp3D([0, 0, 0], [4, 8, 12], 0.5);
    expect(res).toBeInstanceOf(Vec3);
    expect(res.xyz).toEqual([2, 4, 6]);
    expect(lerp3D([0, 0, 0], [4, 8, 12], 1.5).xyz).toEqual([6, 12, 18]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec3(0, 0, 0);
    expect(lerp3D(v, { x: 4, y: 8, z: 12 }, 0.5, v)).toBe(v);
    expect(v.xyz).toEqual([2, 4, 6]);
  });
});
