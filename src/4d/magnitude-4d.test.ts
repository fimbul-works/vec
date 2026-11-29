import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { magnitude4D } from "./magnitude-4d.js";

describe("magnitude4D", () => {
  test("computes vector magnitude for mixed inputs", () => {
    expect(magnitude4D([1, 2, 2, 4])).toBe(5);
    expect(magnitude4D(new Vec4(1, 2, 2, 4))).toBe(5);
    expect(magnitude4D({ x: 2, y: 4, z: 4, w: 8 })).toBe(10);
    expect(magnitude4D(new Float32Array([0, 0, 0, 0]))).toBe(0);
  });
});
