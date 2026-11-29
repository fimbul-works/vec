import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { distanceChebyshev4D } from "./distance-chebyshev-4d.js";

describe("distanceChebyshev4D", () => {
  test("computes Chebyshev distance for mixed inputs", () => {
    expect(distanceChebyshev4D([0, 0, 0, 0], [3, 4, 5, 6])).toBe(6);
    expect(distanceChebyshev4D(new Vec4(1, 2, 3, 4), { x: 8, y: 4, z: 5, w: 6 })).toBe(7);
    expect(distanceChebyshev4D([0, 0, 0, 0], [2, 9, 4, 1])).toBe(9);
    expect(distanceChebyshev4D([0, 0, 0, 0], [2, 4, 11, 1])).toBe(11);
    expect(distanceChebyshev4D(new Float32Array([1, 2, 3, 4]), [1, 2, 3, 4])).toBe(0);
  });
});
