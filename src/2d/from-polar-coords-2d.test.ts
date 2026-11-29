import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { fromPolarCoords2D } from "./from-polar-coords-2d.js";

describe("fromPolarCoords2D", () => {
  test("creates Vec2 from polar coordinates", () => {
    const res = fromPolarCoords2D(Math.PI / 3, 2);
    expect(res).toBeInstanceOf(Vec2);
    expect(res.x).toBeCloseTo(1);
    expect(res.y).toBeCloseTo(Math.sqrt(3));
  });

  test("writes into explicit out with default magnitude", () => {
    const out = { x: 0, y: 0 };
    expect(fromPolarCoords2D(0, undefined, out)).toBe(out);
    expect(out.x).toBeCloseTo(1);
    expect(out.y).toBeCloseTo(0);
  });
});
