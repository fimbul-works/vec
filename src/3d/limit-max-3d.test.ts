import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { limitMax3D } from "./limit-max-3d.js";

describe("limitMax3D", () => {
  test("limits maximum magnitude", () => {
    const limited = limitMax3D([6, 8, 0], 5);
    expect(limited).toBeInstanceOf(Vec3);
    expect(limited.x).toBeCloseTo(3);
    expect(limited.y).toBeCloseTo(4);
    expect(limited.z).toBeCloseTo(0);

    expect(limitMax3D([3, 4, 0], 10).xyz).toEqual([3, 4, 0]);
    expect(limitMax3D([0, 0, 0], 5).xyz).toEqual([0, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec3(6, 8, 0);
    expect(limitMax3D(v, 5, v)).toBe(v);
    expect(v.x).toBeCloseTo(3);
    expect(v.y).toBeCloseTo(4);
    expect(v.z).toBeCloseTo(0);
  });
});
