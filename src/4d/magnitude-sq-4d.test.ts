import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { magnitudeSq4D } from "./magnitude-sq-4d.js";

describe("magnitudeSq4D", () => {
  test("computes squared magnitude for mixed inputs", () => {
    expect(magnitudeSq4D([1, 2, 2, 4])).toBe(25);
    expect(magnitudeSq4D(new Vec4(1, 2, 2, 4))).toBe(25);
    expect(magnitudeSq4D({ x: 2, y: 4, z: 4, w: 8 })).toBe(100);
    expect(magnitudeSq4D(new Float32Array([0, 0, 0, 0]))).toBe(0);
  });
});
