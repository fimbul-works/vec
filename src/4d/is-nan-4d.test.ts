import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { isNaN4D } from "./is-nan-4d.js";

describe("isNaN4D", () => {
  test("detects NaN in any component", () => {
    expect(isNaN4D([Number.NaN, 0, 0, 0])).toBe(true);
    expect(isNaN4D({ x: 0, y: Number.NaN, z: 0, w: 0 })).toBe(true);
    expect(isNaN4D(new Vec4(0, 0, Number.NaN, 1))).toBe(true);
    expect(isNaN4D(new Float32Array([1, 2, 3, Number.NaN]))).toBe(true);
    expect(isNaN4D([1, 2, 3, 4])).toBe(false);
    expect(isNaN4D([Number.POSITIVE_INFINITY, 0, 0, 0])).toBe(false);
  });
});
