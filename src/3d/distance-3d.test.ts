import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { distance3D } from "./distance-3d.js";

describe("distance3D", () => {
  test("computes Euclidean distance for mixed inputs", () => {
    expect(distance3D([0, 0, 0], [3, 4, 12])).toBe(13);
    expect(distance3D(new Vec3(1, 2, 3), { x: 4, y: 6, z: 15 })).toBe(13);
    expect(distance3D(new Float32Array([3, 4, 5]), [3, 4, 5])).toBe(0);
  });
});
