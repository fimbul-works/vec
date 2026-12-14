import { expect, test } from "vitest";
import type { Vector } from "./types.js";
import { vectorWidth } from "./vector-width.js";

test.each<{ vector: Vector; width: number }>([
  { vector: [1, 2], width: 2 },
  { vector: [1, 2, 3], width: 3 },
  { vector: [1, 2, 3, 4], width: 4 },
  { vector: new Float32Array(0), width: 0 },
  { vector: new Float32Array(3), width: 3 },
  { vector: new Float64Array(6).subarray(1, 3), width: 2 },
  { vector: new Float64Array(6), width: 6 },
  { vector: { x: 1, y: 2 }, width: 2 },
  { vector: { x: 1, y: 2, z: 3 }, width: 3 },
  { vector: { x: 1, y: 2, z: 3, w: 4 }, width: 4 },
])("detects width $width for $vector", ({ vector, width }) => {
  expect(vectorWidth(vector)).toBe(width);
});

test("detects inherited components without invoking getters", () => {
  class Accessors {
    get x(): number {
      throw new Error("Called component getter");
    }
    get y(): number {
      throw new Error("Called component getter");
    }
    get z(): number {
      throw new Error("Called component getter");
    }
  }
  expect(vectorWidth(new Accessors())).toBe(3);
});

test.each([null, undefined, 2, {}, { x: 1 }, { length: 2, 0: 1, 1: 2 }, new Int32Array(2)])(
  "rejects unsupported vector shape %j",
  (value) => {
    expect(() => vectorWidth(value as Vector)).toThrow(TypeError);
  },
);
