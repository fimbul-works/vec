import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { distanceManhattan4D } from "./distance-manhattan-4d.js";

describe("distanceManhattan4D", () => {
  test("computes Manhattan distance for mixed inputs", () => {
    expect(distanceManhattan4D([0, 0, 0, 0], [1, 2, 3, 4])).toBe(10);
    expect(distanceManhattan4D(new Vec4(1, 2, 3, 4), { x: 4, y: 6, z: 8, w: 10 })).toBe(18);
    expect(distanceManhattan4D(new Float32Array([1, 2, 3, 4]), [1, 2, 3, 4])).toBe(0);
  });
});
