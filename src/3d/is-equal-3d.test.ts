import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { isEqual3D } from "./is-equal-3d.js";

describe("isEqual3D", () => {
  test("checks strict component equality across mixed inputs", () => {
    expect(isEqual3D([3, 4, 5], { x: 3, y: 4, z: 5 })).toBe(true);
    expect(isEqual3D(new Vec3(3, 4, 5), new Float32Array([3, 4, 5]))).toBe(true);
    expect(isEqual3D([3, 4, 5], [3, 4, 6])).toBe(false);
    expect(isEqual3D([3, 4, 5], [4, 4, 5])).toBe(false);
  });
});
