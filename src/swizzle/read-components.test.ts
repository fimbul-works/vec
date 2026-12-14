import { expect, test } from "vitest";
import { readComponent } from "./read-components.js";
import type { Vector } from "./types.js";

const sources: Vector[] = [
  { x: 1, y: 2, z: 3, w: 4 },
  [1, 2, 3, 4],
  new Float32Array([1, 2, 3, 4]),
  new Float64Array([1, 2, 3, 4]),
];

test.each(sources.map((source) => ({ source })))("reads canonical components from $source", ({ source }) => {
  expect([0, 1, 2, 3].map((index) => readComponent(source, index))).toEqual([1, 2, 3, 4]);
});

test("reads only the selected object property", () => {
  const source = {
    x: 1,
    get y(): number {
      throw new Error("Unselected getter called");
    },
  };
  expect(readComponent(source, 0)).toBe(1);
});

test("preserves nonfinite and signed-zero values", () => {
  const source: Vector = [NaN, Infinity, -Infinity, -0];
  expect([0, 1, 2, 3].map((index) => readComponent(source, index))).toEqual([NaN, Infinity, -Infinity, -0]);
});

test("rejects missing and nonnumeric components", () => {
  expect(() => readComponent([1, 2], 2)).toThrow(TypeError);
  expect(() => readComponent(new Float32Array(2), 2)).toThrow(TypeError);
  expect(() => readComponent({ x: 1, y: 2 }, 2)).toThrow(TypeError);
  expect(() => readComponent({ x: 1, y: "2" } as unknown as Vector, 1)).toThrow(TypeError);
});
