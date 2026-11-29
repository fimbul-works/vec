import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { distanceMinkowski4D } from "./distance-minkowski-4d.js";

describe("distanceMinkowski4D", () => {
  test("computes Minkowski distance for mixed inputs", () => {
    expect(distanceMinkowski4D([0, 0, 0, 0], [1, 2, 2, 4], 2)).toBeCloseTo(5);
    expect(distanceMinkowski4D(new Vec4(0, 0, 0, 0), { x: 1, y: 2, z: 3, w: 4 }, 3)).toBeCloseTo(
      (1 + 8 + 27 + 64) ** (1 / 3),
    );
    expect(distanceMinkowski4D(new Float32Array([1, 2, 3, 4]), [4, 6, 8, 10], 1)).toBeCloseTo(18);
  });
});
