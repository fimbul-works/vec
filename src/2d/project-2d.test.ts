import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { project2D } from "./project-2d.js";

describe("project2D", () => {
  test("projects vector onto another", () => {
    const res = project2D([3, 4], [2, 1]);
    expect(res).toBeInstanceOf(Vec2);
    expect(res.x).toBeCloseTo(4);
    expect(res.y).toBeCloseTo(2);
    expect(project2D([3, 4], [0, 0]).xy).toEqual([0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec2(3, 4);
    expect(project2D(v, [1, 0], v)).toBe(v);
    expect(v.x).toBeCloseTo(3);
    expect(v.y).toBeCloseTo(0);
  });
});
