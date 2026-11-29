import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { subtract2D } from "./subtract-2d.js";

describe("subtract2D", () => {
  test("allocates a new Vec2 without mutating inputs", () => {
    const a = { x: 5, y: 7 };
    const b: [number, number] = [2, 3];
    const res = subtract2D(a, b);

    expect(res).toBeInstanceOf(Vec2);
    expect(res.xy).toEqual([3, 4]);
    expect(a).toEqual({ x: 5, y: 7 });
  });

  test("writes into explicit out and handles aliasing", () => {
    const out: [number, number] = [0, 0];
    expect(subtract2D(new Vec2(5, 7), { x: 2, y: 3 }, out)).toBe(out);
    expect(out).toEqual([3, 4]);

    const v = new Vec2(3, 4);
    expect(subtract2D(v, v, v)).toBe(v);
    expect(v.xy).toEqual([0, 0]);
  });
});
