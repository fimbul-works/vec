import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { zero2D } from "./zero-2d.js";

describe("zero2D", () => {
  test("creates (0, 0) Vec2 or zeroes explicit out", () => {
    const z = zero2D();
    expect(z).toBeInstanceOf(Vec2);
    expect(z.xy).toEqual([0, 0]);

    const tuple: [number, number] = [9, 9];
    expect(zero2D(tuple)).toBe(tuple);
    expect(tuple).toEqual([0, 0]);

    const v = new Vec2(3, 4);
    expect(zero2D(v)).toBe(v);
    expect(v.xy).toEqual([0, 0]);
  });
});
