import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { normalize4D } from "./normalize-4d.js";

describe("normalize4D", () => {
  test("allocates a new normalized Vec4", () => {
    const res = normalize4D([1, 2, 2, 4]);

    expect(res).toBeInstanceOf(Vec4);
    expect(res.x).toBeCloseTo(0.2);
    expect(res.y).toBeCloseTo(0.4);
    expect(res.z).toBeCloseTo(0.4);
    expect(res.w).toBeCloseTo(0.8);
    expect(res.magnitude).toBeCloseTo(1);
    expect(normalize4D([0, 0, 0, 0]).xyzw).toEqual([0, 0, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec4(1, 2, 2, 4);
    expect(normalize4D(v, v)).toBe(v);
    expect(v.x).toBeCloseTo(0.2);
    expect(v.y).toBeCloseTo(0.4);
    expect(v.z).toBeCloseTo(0.4);
    expect(v.w).toBeCloseTo(0.8);

    const out: [number, number, number, number] = [9, 9, 9, 9];
    expect(normalize4D({ x: 0, y: 0, z: 0, w: 0 }, out)).toEqual([0, 0, 0, 0]);
  });
});
