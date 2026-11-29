import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { isZero4D } from "./is-zero-4d.js";

describe("isZero4D", () => {
  test("checks exact zero across mixed inputs", () => {
    expect(isZero4D([0, 0, 0, 0])).toBe(true);
    expect(isZero4D({ x: 0, y: 0, z: 0, w: 0 })).toBe(true);
    expect(isZero4D(new Vec4(0, 0, 0, 0))).toBe(true);
    expect(isZero4D(new Float32Array([0, 0, 0, 0]))).toBe(true);
    expect(isZero4D([0, 0, 0, 0.0001])).toBe(false);
    expect(isZero4D([1, 0, 0, 0])).toBe(false);
  });
});
