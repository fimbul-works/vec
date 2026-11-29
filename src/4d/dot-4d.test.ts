import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { dot4D } from "./dot-4d.js";

describe("dot4D", () => {
  test("computes dot product for mixed inputs", () => {
    expect(dot4D([1, 2, 3, 4], [5, 6, 7, 8])).toBe(70);
    expect(dot4D(new Vec4(1, 2, 3, 4), { x: 5, y: 6, z: 7, w: 8 })).toBe(70);
    expect(dot4D(new Float32Array([1, 0, 0, 0]), [0, 0, 0, 1])).toBe(0);
  });
});
