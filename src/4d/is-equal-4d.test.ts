import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { isEqual4D } from "./is-equal-4d.js";

describe("isEqual4D", () => {
  test("checks strict component equality across mixed inputs", () => {
    expect(isEqual4D([1, 2, 3, 4], { x: 1, y: 2, z: 3, w: 4 })).toBe(true);
    expect(isEqual4D(new Vec4(1, 2, 3, 4), new Float32Array([1, 2, 3, 4]))).toBe(true);
    expect(isEqual4D([1, 2, 3, 4], [1, 2, 3, 5])).toBe(false);
    expect(isEqual4D([1, 2, 3, 4], [2, 2, 3, 4])).toBe(false);
  });
});
