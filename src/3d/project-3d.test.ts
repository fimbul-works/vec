import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { project3D } from "./project-3d.js";

describe("project3D", () => {
  test("projects vector onto another", () => {
    const res = project3D([3, 4, 5], [2, 1, 2]);
    expect(res).toBeInstanceOf(Vec3);
    // dot([3,4,5],[2,1,2]) = 6+4+10 = 20, dot(b,b) = 9, f = 20/9
    expect(res.x).toBeCloseTo(40 / 9);
    expect(res.y).toBeCloseTo(20 / 9);
    expect(res.z).toBeCloseTo(40 / 9);
    expect(project3D([3, 4, 5], [0, 0, 0]).xyz).toEqual([0, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec3(3, 4, 5);
    expect(project3D(v, [1, 0, 0], v)).toBe(v);
    expect(v.x).toBeCloseTo(3);
    expect(v.y).toBeCloseTo(0);
    expect(v.z).toBeCloseTo(0);
  });
});
