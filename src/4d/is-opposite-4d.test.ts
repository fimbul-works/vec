import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { isOpposite4D } from "./is-opposite-4d.js";

describe("isOpposite4D", () => {
  test("checks exact opposition across mixed inputs", () => {
    expect(isOpposite4D([1, 2, 3, 4], { x: -1, y: -2, z: -3, w: -4 })).toBe(true);
    expect(isOpposite4D(new Vec4(1, -2, 3, -4), [-1, 2, -3, 4])).toBe(true);
    expect(isOpposite4D([1, 2, 3, 4], [1, -2, -3, -4])).toBe(false);
    expect(isOpposite4D([1, 2, 3, 4], [-1, -2, -3, 4])).toBe(false);
  });
});
