import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { copy4D } from "./copy-4d.js";

describe("copy4D", () => {
  test("copies source components into target and returns target", () => {
    const target = new Vec4();
    expect(copy4D(target, [7, 8, 9, 10])).toBe(target);
    expect(target.xyzw).toEqual([7, 8, 9, 10]);

    const tupleOut: [number, number, number, number] = [0, 0, 0, 0];
    expect(copy4D(tupleOut, { x: 11, y: 12, z: 13, w: 14 })).toBe(tupleOut);
    expect(tupleOut).toEqual([11, 12, 13, 14]);
  });

  test("handles aliasing when target and source are the same", () => {
    const v = new Vec4(1, 2, 3, 4);
    expect(copy4D(v, v)).toBe(v);
    expect(v.xyzw).toEqual([1, 2, 3, 4]);
  });
});
