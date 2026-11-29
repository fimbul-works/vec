import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { fromCylindricalCoords3D } from "./from-cylindrical-coords-3d.js";

describe("fromCylindricalCoords3D", () => {
  test("creates Vec3 from cylindrical coordinates", () => {
    const res = fromCylindricalCoords3D(2, Math.PI / 3, 5);
    expect(res).toBeInstanceOf(Vec3);
    expect(res.x).toBeCloseTo(1);
    expect(res.y).toBeCloseTo(Math.sqrt(3));
    expect(res.z).toBe(5);
  });

  test("writes into explicit out", () => {
    const out = { x: 0, y: 0, z: 0 };
    expect(fromCylindricalCoords3D(3, Math.PI / 2, 7, out)).toBe(out);
    expect(out.x).toBeCloseTo(0);
    expect(out.y).toBeCloseTo(3);
    expect(out.z).toBe(7);
  });
});
