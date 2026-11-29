import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { normalize2D } from "./normalize-2d.js";

describe("normalize2D", () => {
  test("allocates a new normalized Vec2", () => {
    const res = normalize2D([3, 4]);

    expect(res).toBeInstanceOf(Vec2);
    expect(res.x).toBeCloseTo(0.6);
    expect(res.y).toBeCloseTo(0.8);
    expect(res.magnitude).toBeCloseTo(1);
    expect(normalize2D([0, 0]).xy).toEqual([0, 0]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec2(3, 4);
    expect(normalize2D(v, v)).toBe(v);
    expect(v.x).toBeCloseTo(0.6);
    expect(v.y).toBeCloseTo(0.8);

    const out: [number, number] = [9, 9];
    expect(normalize2D({ x: 0, y: 0 }, out)).toEqual([0, 0]);
  });
});
