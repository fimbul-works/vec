import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { reflect2D } from "./reflect-2d.js";

describe("reflect2D", () => {
  test("reflects across normal without mutating inputs", () => {
    const v: [number, number] = [1, 1];
    const res = reflect2D(v, [0, 1]);
    expect(res).toBeInstanceOf(Vec2);
    expect(res.xy).toEqual([1, -1]);
    expect(v).toEqual([1, 1]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec2(1, 1);
    expect(reflect2D(v, { x: 0, y: 1 }, v)).toBe(v);
    expect(v.xy).toEqual([1, -1]);
  });
});
