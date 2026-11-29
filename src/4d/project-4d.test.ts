import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { project4D } from "./project-4d.js";

describe("project4D", () => {
  test("projects vector onto another", () => {
    const res = project4D([1, 2, 3, 4], [2, 1, 2, 1]);
    expect(res).toBeInstanceOf(Vec4);
    // dot([1,2,3,4],[2,1,2,1]) = 2+2+6+4 = 14, dot(b,b) = 10, f = 1.4
    expect(res.x).toBeCloseTo(2.8);
    expect(res.y).toBeCloseTo(1.4);
    expect(res.z).toBeCloseTo(2.8);
    expect(res.w).toBeCloseTo(1.4);
    expect(project4D([1, 2, 3, 4], [0, 0, 0, 0]).xyzw).toEqual([0, 0, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec4(1, 2, 3, 4);
    expect(project4D(v, [0, 1, 0, 0], v)).toBe(v);
    expect(v.x).toBeCloseTo(0);
    expect(v.y).toBeCloseTo(2);
    expect(v.z).toBeCloseTo(0);
    expect(v.w).toBeCloseTo(0);
  });
});
