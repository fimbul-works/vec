import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { multiply3D } from "./multiply-3d.js";

describe("multiply3D", () => {
  test("allocates a new Vec3 without mutating inputs", () => {
    const a: [number, number, number] = [2, 3, 4];
    const b = new Vec3(5, -6, 7);
    const res = multiply3D(a, b);

    expect(res).toBeInstanceOf(Vec3);
    expect(res.xyz).toEqual([10, -18, 28]);
    expect(a).toEqual([2, 3, 4]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out = new Float32Array(3);
    expect(multiply3D({ x: 2, y: 3, z: 4 }, [5, 6, 7], out)).toBe(out);
    expect([...out]).toEqual([10, 18, 28]);

    const v = new Vec3(2, 3, 4);
    expect(multiply3D(v, v, v)).toBe(v);
    expect(v.xyz).toEqual([4, 9, 16]);
  });
});
