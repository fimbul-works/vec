import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { distanceSq4D } from "./distance-sq-4d.js";

describe("distanceSq4D", () => {
  test("computes squared Euclidean distance for mixed inputs", () => {
    expect(distanceSq4D([0, 0, 0, 0], [1, 2, 2, 4])).toBe(25);
    expect(distanceSq4D(new Vec4(1, 2, 3, 4), { x: 2, y: 4, z: 5, w: 8 })).toBe(25);
    expect(distanceSq4D(new Float32Array([1, 2, 3, 4]), [1, 2, 3, 4])).toBe(0);
  });
});
