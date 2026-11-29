import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { turnRight2D } from "./turn-right-2d.js";

describe("turnRight2D", () => {
  test("rotates 90 degrees clockwise", () => {
    const res = turnRight2D([3, 4]);
    expect(res).toBeInstanceOf(Vec2);
    expect(res.xy).toEqual([4, -3]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const v = new Vec2(3, 4);
    expect(turnRight2D(v, v)).toBe(v);
    expect(v.xy).toEqual([4, -3]);
  });
});
