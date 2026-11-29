import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { turnLeft2D } from "./turn-left-2d.js";

describe("turnLeft2D", () => {
  test("rotates 90 degrees counter-clockwise", () => {
    const res = turnLeft2D([3, 4]);
    expect(res).toBeInstanceOf(Vec2);
    expect(res.xy).toEqual([-4, 3]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec2(3, 4);
    expect(turnLeft2D(v, v)).toBe(v);
    expect(v.xy).toEqual([-4, 3]);
  });
});
