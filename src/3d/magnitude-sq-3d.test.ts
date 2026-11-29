import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { magnitudeSq3D } from "./magnitude-sq-3d.js";

describe("magnitudeSq3D", () => {
  test("computes squared magnitude for mixed inputs", () => {
    expect(magnitudeSq3D([3, 4, 12])).toBe(169);
    expect(magnitudeSq3D(new Vec3(3, 4, 12))).toBe(169);
    expect(magnitudeSq3D({ x: 6, y: 8, z: 0 })).toBe(100);
    expect(magnitudeSq3D(new Float32Array([0, 0, 0]))).toBe(0);
  });
});
