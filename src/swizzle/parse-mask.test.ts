import { expect, test } from "vitest";
import { parseMask } from "./parse-mask.js";

test.each([
  ["yx", 2, [1, 0]],
  ["brg", 3, [2, 0, 1]],
  ["qpts", 4, [3, 2, 1, 0]],
  ["xxyy", 2, [0, 0, 1, 1]],
  ["bbg", 3, [2, 2, 1]],
  ["tsts", 2, [1, 0, 1, 0]],
])("maps %s at width %i", (keys, width, expected) => {
  expect(parseMask(keys, width)).toEqual(expected);
});

test.each(["", "x", "xyzwx"])("rejects invalid length %j", (keys) => {
  expect(() => parseMask(keys, 4)).toThrow(RangeError);
});

test.each(["xg", "rs", "sy", "XY", "_x", "x_", "x "])("rejects invalid or mixed keys %j", (keys) => {
  expect(() => parseMask(keys, 4)).toThrow(TypeError);
});

test.each(["xz", "rb", "sp"])("rejects unavailable components in %s", (keys) => {
  expect(() => parseMask(keys, 2)).toThrow(RangeError);
});

test.each(["xx", "rrg", "stst"])("rejects repeats in a unique mask %s", (keys) => {
  expect(() => parseMask(keys, 4, true)).toThrow(/unique/);
});

test("accepts a unique permutation and rejects non-string masks", () => {
  expect(parseMask("abgr", 4, true)).toEqual([3, 2, 1, 0]);
  expect(() => parseMask(12 as unknown as string, 4)).toThrow(TypeError);
});
