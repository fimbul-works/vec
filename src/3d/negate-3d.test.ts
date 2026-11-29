import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { negate3D } from "./negate-3d.js";

describe("negate3D", () => {
  test("allocates a new Vec3 without mutating input", () => {
    const v: [number, number, number] = [3, -4, 5];
    const res = negate3D(v);

    expect(res).toBeInstanceOf(Vec3);
    expect(res.xyz).toEqual([-3, 4, -5]);
    expect(v).toEqual([3, -4, 5]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out = new Float32Array(3);
    expect(negate3D({ x: 3, y: -4, z: 5 }, out)).toBe(out);
    expect([...out]).toEqual([-3, 4, -5]);

    const v = new Vec3(3, -4, 5);
    expect(negate3D(v, v)).toBe(v);
    expect(v.xyz).toEqual([-3, 4, -5]);
  });
});
