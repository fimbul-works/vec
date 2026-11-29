import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { random4D } from "./random-4d.js";

describe("random4D", () => {
  test("creates random unit Vec4", () => {
    const v = random4D();
    expect(v).toBeInstanceOf(Vec4);
    expect(v.magnitude).toBeCloseTo(1);

    const det = random4D(() => 0.25);
    expect(det.magnitude).toBeCloseTo(1);
    expect(det.x).toBeCloseTo(0);
    expect(det.y).toBeCloseTo(1 / Math.SQRT2);
    expect(det.z).toBeCloseTo(0);
    expect(det.w).toBeCloseTo(1 / Math.SQRT2);
  });

  test("writes into explicit out", () => {
    const out = new Vec4();
    expect(random4D(undefined, out)).toBe(out);
    expect(out.magnitude).toBeCloseTo(1);
  });
});
