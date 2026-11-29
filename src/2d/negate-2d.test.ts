import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { negate2D } from "./negate-2d.js";

describe("negate2D", () => {
  test("allocates a new Vec2 without mutating input", () => {
    const v: [number, number] = [3, -4];
    const res = negate2D(v);

    expect(res).toBeInstanceOf(Vec2);
    expect(res.xy).toEqual([-3, 4]);
    expect(v).toEqual([3, -4]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out = new Float32Array(2);
    expect(negate2D({ x: 3, y: -4 }, out)).toBe(out);
    expect([...out]).toEqual([-3, 4]);

    const v = new Vec2(3, -4);
    expect(negate2D(v, v)).toBe(v);
    expect(v.xy).toEqual([-3, 4]);
  });
});
