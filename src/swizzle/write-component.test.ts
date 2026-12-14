import { expect, test, vi } from "vitest";
import type { Vector } from "./types.js";
import { writeComponent } from "./write-component.js";

test("maps each index to its canonical object property", () => {
  const out = { x: 1, y: 2, z: 3, w: 4, tag: "unchanged" };
  for (const [index, value] of [5, 6, 7, 8].entries()) writeComponent(out, index, value);
  expect(out).toEqual({ x: 5, y: 6, z: 7, w: 8, tag: "unchanged" });
});

test("calls only the selected setter", () => {
  const setX = vi.fn();
  const setY = vi.fn();
  const out = {
    set x(value: number) {
      setX(value);
    },
    set y(value: number) {
      setY(value);
    },
  };
  writeComponent(out, 1, -0);
  expect(setY).toHaveBeenCalledExactlyOnceWith(-0);
  expect(setX).not.toHaveBeenCalled();
});

test.each<{ out: Vector }>([
  { out: [1, 2, 3, 4] },
  { out: new Float32Array([1, 2, 3, 4]) },
  { out: new Float64Array([1, 2, 3, 4]) },
])("writes to the selected index in $out", ({ out }) => {
  writeComponent(out, 0, NaN);
  writeComponent(out, 3, Infinity);
  expect(Array.from(out as ArrayLike<number>)).toEqual([NaN, 2, 3, Infinity]);
});

test("honors the offset of a typed-array view", () => {
  const backing = new Float64Array([1, 2, 3, 4]);
  writeComponent(backing.subarray(1, 3), 1, 7);
  expect([...backing]).toEqual([1, 2, 7, 4]);
});
