import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { isOpposite3D } from "./is-opposite-3d.js";

describe("isOpposite3D", () => {
  test("checks exact opposition across mixed inputs", () => {
    expect(isOpposite3D([3, 4, 5], { x: -3, y: -4, z: -5 })).toBe(true);
    expect(isOpposite3D(new Vec3(3, -4, 5), [-3, 4, -5])).toBe(true);
    expect(isOpposite3D([3, 4, 5], [3, -4, -5])).toBe(false);
    expect(isOpposite3D([3, 4, 5], [-3, -4, 5])).toBe(false);
  });
});
