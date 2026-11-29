import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { isOpposite2D } from "./is-opposite-2d.js";

describe("isOpposite2D", () => {
  test("checks exact opposition across mixed inputs", () => {
    expect(isOpposite2D([3, 4], { x: -3, y: -4 })).toBe(true);
    expect(isOpposite2D(new Vec2(3, -4), [-3, 4])).toBe(true);
    expect(isOpposite2D([3, 4], [3, -4])).toBe(false);
    expect(isOpposite2D([3, 4], [-3, 4])).toBe(false);
  });
});
