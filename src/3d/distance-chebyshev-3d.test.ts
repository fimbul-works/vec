import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { distanceChebyshev3D } from "./distance-chebyshev-3d.js";

describe("distanceChebyshev3D", () => {
  test("computes Chebyshev distance for mixed inputs", () => {
    expect(distanceChebyshev3D([0, 0, 0], [3, 4, 5])).toBe(5);
    expect(distanceChebyshev3D(new Vec3(1, 2, 3), { x: 8, y: 4, z: 5 })).toBe(7);
    expect(distanceChebyshev3D([0, 0, 0], [2, 9, 4])).toBe(9);
    expect(distanceChebyshev3D(new Float32Array([3, 4, 5]), [3, 4, 5])).toBe(0);
  });
});
