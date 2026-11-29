import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { random2D } from "./random-2d.js";

describe("random2D", () => {
  test("creates random unit Vec2", () => {
    const v = random2D();
    expect(v).toBeInstanceOf(Vec2);
    expect(v.magnitude).toBeCloseTo(1);

    const det = random2D(() => 0.25);
    expect(det.x).toBeCloseTo(0);
    expect(det.y).toBeCloseTo(1);
  });

  test("writes into explicit out", () => {
    const out = new Vec2();
    expect(random2D(undefined, out)).toBe(out);
    expect(out.magnitude).toBeCloseTo(1);
  });
});
