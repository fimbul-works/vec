import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { clone3D } from "./clone-3d.js";

describe("clone3D", () => {
  test("clones any Vec3DLike into a new Vec3", () => {
    const src = new Vec3(3, 4, 5);
    const cloned = clone3D(src);
    expect(cloned).toBeInstanceOf(Vec3);
    expect(cloned).not.toBe(src);
    expect(cloned.xyz).toEqual([3, 4, 5]);

    expect(clone3D({ x: 5, y: 6, z: 7 }).xyz).toEqual([5, 6, 7]);
    expect(clone3D([7, 8, 9]).xyz).toEqual([7, 8, 9]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out: [number, number, number] = [0, 0, 0];
    expect(clone3D({ x: 1, y: 2, z: 3 }, out)).toBe(out);
    expect(out).toEqual([1, 2, 3]);

    const v = new Vec3(3, 4, 5);
    expect(clone3D(v, v)).toBe(v);
    expect(v.xyz).toEqual([3, 4, 5]);
  });
});
