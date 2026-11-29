import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { rotateAround2D } from "./rotate-around-2d.js";

describe("rotateAround2D", () => {
  test("rotates around arbitrary axis", () => {
    const res = rotateAround2D([2, 0], Math.PI / 2, [1, 0]);
    expect(res).toBeInstanceOf(Vec2);
    expect(res.x).toBeCloseTo(1);
    expect(res.y).toBeCloseTo(1);
  });

  test("writes into explicit out and handles aliasing (including v === axis === out)", () => {
    const v = new Vec2(2, 0);
    expect(rotateAround2D(v, Math.PI / 2, [1, 0], v)).toBe(v);
    expect(v.x).toBeCloseTo(1);
    expect(v.y).toBeCloseTo(1);

    const same = new Vec2(2, 3);
    expect(rotateAround2D(same, Math.PI / 2, same, same)).toBe(same);
    expect(same.x).toBeCloseTo(2);
    expect(same.y).toBeCloseTo(3);
  });
});
