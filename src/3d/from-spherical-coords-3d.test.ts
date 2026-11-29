import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { fromSphericalCoords3D } from "./from-spherical-coords-3d.js";

describe("fromSphericalCoords3D", () => {
  test("creates Vec3 from spherical coordinates", () => {
    const res = fromSphericalCoords3D(Math.PI / 3, Math.PI / 4, 2);
    expect(res).toBeInstanceOf(Vec3);
    expect(res.x).toBeCloseTo(2 * Math.sin(Math.PI / 3) * Math.cos(Math.PI / 4));
    expect(res.y).toBeCloseTo(2 * Math.sin(Math.PI / 3) * Math.sin(Math.PI / 4));
    expect(res.z).toBeCloseTo(1);
  });

  test("writes into explicit out with default magnitude", () => {
    const out = { x: 0, y: 0, z: 0 };
    expect(fromSphericalCoords3D(Math.PI / 2, 0, undefined, out)).toBe(out);
    expect(out.x).toBeCloseTo(1);
    expect(out.y).toBeCloseTo(0);
    expect(out.z).toBeCloseTo(0);
  });
});
