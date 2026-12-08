import { describe, expect, test } from "vitest";
import { vectorComponents } from "./vector-components.js";

describe("vectorComponents", () => {
  test("fills all components from a lone scalar and preserves signed zero", () => {
    expect(vectorComponents(4, [-0])).toEqual([-0, -0, -0, -0]);
  });

  test("consumes mixed inputs from left to right", () => {
    expect(vectorComponents(4, [1, new Float32Array([2, 3]), [4]])).toEqual([1, 2, 3, 4]);
  });

  test("stops reading an iterable as soon as the vector is full", () => {
    function* components() {
      yield 2;
      yield 3;
      throw new Error("Read an unused component");
    }

    expect(vectorComponents(3, [1, components()])).toEqual([1, 2, 3]);
  });

  test("rejects arguments after all components are filled", () => {
    expect(() => vectorComponents(2, [[1, 2, 3], 4])).toThrow(RangeError);
  });

  test("rejects missing components", () => {
    expect(() => vectorComponents(2, [])).toThrow(RangeError);
    expect(() => vectorComponents(2, [[1]])).toThrow(RangeError);
  });

  test("rejects holes in numeric arrays", () => {
    expect(() => vectorComponents(2, [new Array<number>(2)])).toThrow(TypeError);
  });
});
