import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { fromAngleX2D } from "./from-angle-x-2d.js";

describe("fromAngleX2D", () => {
  test("creates Vec2 from x-axis angle and magnitude", () => {
    const res = fromAngleX2D(Math.PI / 3, 2);
    expect(res).toBeInstanceOf(Vec2);
    expect(res.x).toBeCloseTo(1);
    expect(res.y).toBeCloseTo(Math.sqrt(3));
  });

  test("writes into explicit out with default magnitude", () => {
    const out = { x: 0, y: 0 };
    expect(fromAngleX2D(Math.PI / 2, undefined, out)).toBe(out);
    expect(out.x).toBeCloseTo(0);
    expect(out.y).toBeCloseTo(1);
  });
});
