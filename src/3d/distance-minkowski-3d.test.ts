import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { distanceMinkowski3D } from "./distance-minkowski-3d.js";

describe("distanceMinkowski3D", () => {
  test("computes Minkowski distance for mixed inputs", () => {
    expect(distanceMinkowski3D([0, 0, 0], [3, 4, 12], 2)).toBeCloseTo(13);
    expect(distanceMinkowski3D(new Vec3(0, 0, 0), { x: 3, y: 4, z: 5 }, 3)).toBeCloseTo((27 + 64 + 125) ** (1 / 3));
    expect(distanceMinkowski3D(new Float32Array([1, 2, 3]), [4, 6, 8], 1)).toBeCloseTo(12);
  });
});
