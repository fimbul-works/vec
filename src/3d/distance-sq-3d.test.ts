import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { distanceSq3D } from "./distance-sq-3d.js";

describe("distanceSq3D", () => {
  test("computes squared Euclidean distance for mixed inputs", () => {
    expect(distanceSq3D([0, 0, 0], [3, 4, 12])).toBe(169);
    expect(distanceSq3D(new Vec3(1, 2, 3), { x: 4, y: 6, z: 15 })).toBe(169);
    expect(distanceSq3D(new Float32Array([3, 4, 5]), [3, 4, 5])).toBe(0);
  });
});
