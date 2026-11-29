import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { one3D } from "./one-3d.js";

describe("one3D", () => {
  test("creates (1, 1, 1) Vec3 or fills explicit out with 1", () => {
    const o = one3D();
    expect(o).toBeInstanceOf(Vec3);
    expect(o.xyz).toEqual([1, 1, 1]);

    const tuple: [number, number, number] = [9, 9, 9];
    expect(one3D(tuple)).toBe(tuple);
    expect(tuple).toEqual([1, 1, 1]);

    const obj = { x: 0, y: 0, z: 0 };
    expect(one3D(obj)).toBe(obj);
    expect(obj).toEqual({ x: 1, y: 1, z: 1 });
  });
});
