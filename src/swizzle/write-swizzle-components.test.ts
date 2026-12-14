import { expect, test, vi } from "vitest";
import { ArrayProxyVec4 } from "../4d/classes/array-proxy-vec4.js";
import { writeSwizzleComponents } from "./write-swizzle-components.js";

test("batches a sparse update and notifies with the final vector", () => {
  const onChange = vi.fn((v: Iterable<number>) => [...v]);
  const out = new ArrayProxyVec4([1, 2, 3, 4], 0, 0, { onChange });

  writeSwizzleComponents(out, 4, [3, 1], [8, 9]);
  expect(onChange).toHaveBeenCalledExactlyOnceWith(out);
  expect(onChange).toHaveReturnedWith([1, 9, 3, 8]);

  writeSwizzleComponents(out, 4, [3, 1], [8, 9]);
  expect(onChange).toHaveBeenCalledTimes(1);
});

test("writes only selected indices when the output has no bulk hook", () => {
  const out = new Float64Array([1, 2, 3, 4, 5]);
  writeSwizzleComponents(out, out.length, [3, 1], [8, 9]);
  expect([...out]).toEqual([1, 9, 3, 8, 5]);
});
