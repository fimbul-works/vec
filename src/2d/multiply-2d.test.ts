import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { multiply2D } from "./multiply-2d.js";

describe("multiply2D", () => {
  test("allocates a new Vec2 without mutating inputs", () => {
    const a: [number, number] = [3, 4];
    const b = new Vec2(2, -5);
    const res = multiply2D(a, b);

    expect(res).toBeInstanceOf(Vec2);
    expect(res.xy).toEqual([6, -20]);
    expect(a).toEqual([3, 4]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out = new Float32Array(2);
    expect(multiply2D({ x: 2, y: 3 }, [4, 5], out)).toBe(out);
    expect([...out]).toEqual([8, 15]);

    const v = new Vec2(3, 4);
    expect(multiply2D(v, v, v)).toBe(v);
    expect(v.xy).toEqual([9, 16]);
  });
});
