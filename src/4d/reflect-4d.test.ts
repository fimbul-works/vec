import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { reflect4D } from "./reflect-4d.js";

describe("reflect4D", () => {
  test("reflects across normal without mutating inputs", () => {
    const v: [number, number, number, number] = [1, 1, 0, 0];
    const res = reflect4D(v, [0, 1, 0, 0]);
    expect(res).toBeInstanceOf(Vec4);
    expect(res.xyzw).toEqual([1, -1, 0, 0]);
    expect(v).toEqual([1, 1, 0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec4(1, 2, 3, 4);
    expect(reflect4D(v, { x: 0, y: 0, z: 0, w: 1 }, v)).toBe(v);
    expect(v.xyzw).toEqual([1, 2, 3, -4]);
  });
});
