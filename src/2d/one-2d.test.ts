import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { one2D } from "./one-2d.js";

describe("one2D", () => {
  test("creates (1, 1) Vec2 or fills explicit out with 1", () => {
    const o = one2D();
    expect(o).toBeInstanceOf(Vec2);
    expect(o.xy).toEqual([1, 1]);

    const tuple: [number, number] = [9, 9];
    expect(one2D(tuple)).toBe(tuple);
    expect(tuple).toEqual([1, 1]);

    const obj = { x: 0, y: 0 };
    expect(one2D(obj)).toBe(obj);
    expect(obj).toEqual({ x: 1, y: 1 });
  });
});
