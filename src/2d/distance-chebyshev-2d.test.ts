import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { distanceChebyshev2D } from "./distance-chebyshev-2d.js";

describe("distanceChebyshev2D", () => {
  test("computes Chebyshev distance for mixed inputs", () => {
    expect(distanceChebyshev2D([0, 0], [3, 4])).toBe(4);
    expect(distanceChebyshev2D(new Vec2(1, 2), { x: 6, y: 4 })).toBe(5);
    expect(distanceChebyshev2D(new Float32Array([3, 4]), [3, 4])).toBe(0);
  });
});
