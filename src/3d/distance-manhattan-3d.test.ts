import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { distanceManhattan3D } from "./distance-manhattan-3d.js";

describe("distanceManhattan3D", () => {
  test("computes Manhattan distance for mixed inputs", () => {
    expect(distanceManhattan3D([0, 0, 0], [3, 4, 5])).toBe(12);
    expect(distanceManhattan3D(new Vec3(1, 2, 3), { x: 4, y: 6, z: 8 })).toBe(12);
    expect(distanceManhattan3D(new Float32Array([3, 4, 5]), [3, 4, 5])).toBe(0);
  });
});
