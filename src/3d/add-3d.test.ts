import { describe, expect, test } from "vitest";
import { add3D } from "./add-3d.js";
import { Vec3 } from "./classes/vec3.js";

describe("add3D", () => {
  test("allocates a new Vec3 without mutating inputs", () => {
    const a = new Vec3(1, 2, 3);
    const b: [number, number, number] = [4, -5, 6];
    const res = add3D(a, b);

    expect(res).toBeInstanceOf(Vec3);
    expect(res.xyz).toEqual([5, -3, 9]);
    expect(a.xyz).toEqual([1, 2, 3]);
    expect(b).toEqual([4, -5, 6]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out = { x: 0, y: 0, z: 0 };
    expect(add3D([1, 2, 3], new Float32Array([4, 5, 6]), out)).toBe(out);
    expect(out).toEqual({ x: 5, y: 7, z: 9 });

    const v = new Vec3(1, 2, 3);
    expect(add3D(v, v, v)).toBe(v);
    expect(v.xyz).toEqual([2, 4, 6]);
  });
});
