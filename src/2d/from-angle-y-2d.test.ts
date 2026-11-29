import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { fromAngleY2D } from "./from-angle-y-2d.js";

describe("fromAngleY2D", () => {
  test("creates Vec2 from y-axis angle and magnitude", () => {
    const res = fromAngleY2D(Math.PI / 3, 2);
    expect(res).toBeInstanceOf(Vec2);
    expect(res.x).toBeCloseTo(-Math.sqrt(3));
    expect(res.y).toBeCloseTo(1);
  });

  test("writes into explicit out with default magnitude", () => {
    const out = { x: 0, y: 0 };
    expect(fromAngleY2D(Math.PI / 2, undefined, out)).toBe(out);
    expect(out.x).toBeCloseTo(-1);
    expect(out.y).toBeCloseTo(0);
  });
});
