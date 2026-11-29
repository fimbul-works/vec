import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { dot3D } from "./dot-3d.js";

describe("dot3D", () => {
  test("computes dot product for mixed inputs", () => {
    expect(dot3D([2, 3, 4], [5, 6, 7])).toBe(56);
    expect(dot3D(new Vec3(2, 3, 4), { x: 5, y: 6, z: 7 })).toBe(56);
    expect(dot3D(new Float32Array([1, 0, 0]), [0, 1, 0])).toBe(0);
  });
});
