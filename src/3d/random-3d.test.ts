import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { random3D } from "./random-3d.js";

describe("random3D", () => {
  test("creates random unit Vec3", () => {
    const v = random3D();
    expect(v).toBeInstanceOf(Vec3);
    expect(v.magnitude).toBeCloseTo(1);

    const det = random3D(() => 0.25);
    expect(det.magnitude).toBeCloseTo(1);
    expect(det.z).toBeCloseTo(-0.5);
  });

  test("writes into explicit out", () => {
    const out = new Vec3();
    expect(random3D(undefined, out)).toBe(out);
    expect(out.magnitude).toBeCloseTo(1);
  });
});
