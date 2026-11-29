import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { zero3D } from "./zero-3d.js";

describe("zero3D", () => {
  test("creates (0, 0, 0) Vec3 or zeroes explicit out", () => {
    const z = zero3D();
    expect(z).toBeInstanceOf(Vec3);
    expect(z.xyz).toEqual([0, 0, 0]);

    const tuple: [number, number, number] = [9, 9, 9];
    expect(zero3D(tuple)).toBe(tuple);
    expect(tuple).toEqual([0, 0, 0]);

    const v = new Vec3(3, 4, 5);
    expect(zero3D(v)).toBe(v);
    expect(v.xyz).toEqual([0, 0, 0]);
  });
});
