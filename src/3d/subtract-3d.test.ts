import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { subtract3D } from "./subtract-3d.js";

describe("subtract3D", () => {
  test("allocates a new Vec3 without mutating inputs", () => {
    const a = { x: 5, y: 7, z: 9 };
    const b: [number, number, number] = [2, 3, 4];
    const res = subtract3D(a, b);

    expect(res).toBeInstanceOf(Vec3);
    expect(res.xyz).toEqual([3, 4, 5]);
    expect(a).toEqual({ x: 5, y: 7, z: 9 });
  });

  test("writes into explicit out and handles aliasing", () => {
    const out: [number, number, number] = [0, 0, 0];
    expect(subtract3D(new Vec3(5, 7, 9), { x: 2, y: 3, z: 4 }, out)).toBe(out);
    expect(out).toEqual([3, 4, 5]);

    const v = new Vec3(3, 4, 5);
    expect(subtract3D(v, v, v)).toBe(v);
    expect(v.xyz).toEqual([0, 0, 0]);
  });
});
