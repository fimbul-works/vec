import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { distance4D } from "./distance-4d.js";

describe("distance4D", () => {
  test("computes Euclidean distance for mixed inputs", () => {
    expect(distance4D([0, 0, 0, 0], [1, 2, 2, 4])).toBe(5);
    expect(distance4D(new Vec4(1, 2, 3, 4), { x: 2, y: 4, z: 5, w: 8 })).toBe(5);
    expect(distance4D(new Float32Array([1, 2, 3, 4]), [1, 2, 3, 4])).toBe(0);
  });
});
