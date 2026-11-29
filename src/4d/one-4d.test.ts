import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { one4D } from "./one-4d.js";

describe("one4D", () => {
  test("creates (1, 1, 1, 1) Vec4 or fills explicit out with 1", () => {
    const o = one4D();
    expect(o).toBeInstanceOf(Vec4);
    expect(o.xyzw).toEqual([1, 1, 1, 1]);

    const tuple: [number, number, number, number] = [9, 9, 9, 9];
    expect(one4D(tuple)).toBe(tuple);
    expect(tuple).toEqual([1, 1, 1, 1]);

    const obj = { x: 0, y: 0, z: 0, w: 0 };
    expect(one4D(obj)).toBe(obj);
    expect(obj).toEqual({ x: 1, y: 1, z: 1, w: 1 });
  });
});
