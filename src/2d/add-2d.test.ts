import { describe, expect, test } from "vitest";
import { add2D } from "./add-2d.js";
import { Vec2 } from "./classes/vec2.js";

describe("add2D", () => {
  test("allocates a new Vec2 without mutating inputs", () => {
    const a = new Vec2(3, 4);
    const b: [number, number] = [2, -5];
    const res = add2D(a, b);

    expect(res).toBeInstanceOf(Vec2);
    expect(res.xy).toEqual([5, -1]);
    expect(a.xy).toEqual([3, 4]);
    expect(b).toEqual([2, -5]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out = { x: 0, y: 0 };
    expect(add2D([1, 2], new Float32Array([3, 4]), out)).toBe(out);
    expect(out).toEqual({ x: 4, y: 6 });

    const v = new Vec2(3, 4);
    expect(add2D(v, v, v)).toBe(v);
    expect(v.xy).toEqual([6, 8]);
  });
});
