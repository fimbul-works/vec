import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { magnitude3D } from "./magnitude-3d.js";

describe("magnitude3D", () => {
  test("computes vector magnitude for mixed inputs", () => {
    expect(magnitude3D([3, 4, 12])).toBe(13);
    expect(magnitude3D(new Vec3(3, 4, 12))).toBe(13);
    expect(magnitude3D({ x: 6, y: 8, z: 0 })).toBe(10);
    expect(magnitude3D(new Float32Array([0, 0, 0]))).toBe(0);
  });
});
