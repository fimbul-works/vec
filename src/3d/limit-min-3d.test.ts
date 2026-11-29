import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { limitMin3D } from "./limit-min-3d.js";

describe("limitMin3D", () => {
  test("limits minimum magnitude", () => {
    const limited = limitMin3D([1.5, 2, 0], 5);
    expect(limited).toBeInstanceOf(Vec3);
    expect(limited.x).toBeCloseTo(3);
    expect(limited.y).toBeCloseTo(4);
    expect(limited.z).toBeCloseTo(0);

    expect(limitMin3D([3, 4, 0], 2).xyz).toEqual([3, 4, 0]);
    expect(limitMin3D([0, 0, 0], 5).xyz).toEqual([0, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec3(1.5, 2, 0);
    expect(limitMin3D(v, 5, v)).toBe(v);
    expect(v.x).toBeCloseTo(3);
    expect(v.y).toBeCloseTo(4);
    expect(v.z).toBeCloseTo(0);
  });
});
