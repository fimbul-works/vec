import { describe, expect, expectTypeOf, test } from "vitest";
import { Vec2 } from "../2d/classes/vec2.js";
import type { Vec2Like } from "../2d/types.js";
import { ArrayProxyVec3 } from "../3d/classes/array-proxy-vec3.js";
import { Vec3 } from "../3d/classes/vec3.js";
import type { Vec3Like } from "../3d/types.js";
import { GLArrayProxyVec4 } from "../4d/classes/gl-array-proxy-vec4.js";
import { Vec4 } from "../4d/classes/vec4.js";
import type { Vec4Like } from "../4d/types.js";
import { getSwizzle } from "./get-swizzle.js";

describe("getSwizzle", () => {
  test("allocates by mask length and supports repeated and reordered components", () => {
    expect(getSwizzle(new Vec2(2, 7), "xxyy")).toEqual(new Vec4(2, 2, 7, 7));
    expect(getSwizzle([2, 7], "grg")).toEqual(new Vec3(7, 2, 7));
    expect(getSwizzle(new Vec4(1, 2, 3, 4), "qs")).toEqual(new Vec2(4, 1));
  });

  test("writes into and returns the supplied tuple, object, or typed array", () => {
    const tuple: [number, number, number] = [0, 0, 0];
    const object = { x: 0, y: 0, z: 0, tag: true };
    const typed = new Float64Array([0, 0, 0, 99]);
    expect(getSwizzle([2, 7], "yxy", tuple)).toBe(tuple);
    expect(tuple).toEqual([7, 2, 7]);
    expect(getSwizzle([2, 7], "yxy", object)).toBe(object);
    expect(object).toEqual({ x: 7, y: 2, z: 7, tag: true });
    expect(getSwizzle([2, 7], "yxy", typed)).toBe(typed);
    expect([...typed]).toEqual([7, 2, 7, 99]);
  });

  test("snapshots in-place reads and overlapping array views", () => {
    const tuple: [number, number] = [2, 7];
    getSwizzle(tuple, "yx", tuple);
    expect(tuple).toEqual([7, 2]);

    const backing = new Float32Array([1, 2, 3, 4]);
    getSwizzle(backing.subarray(0, 3), "zxy", backing.subarray(1));
    expect([...backing]).toEqual([1, 3, 1, 2]);
  });

  test("preserves nonfinite numbers", () => {
    expect([...getSwizzle([NaN, Infinity], "yx")]).toEqual([Infinity, NaN]);
    const out = new Float64Array(2);
    expect([...getSwizzle([NaN, Infinity], "yx", out)]).toEqual([Infinity, NaN]);
  });

  test("rejects invalid input before writing", () => {
    const out = new Float32Array([8, 9]);
    for (const keys of ["", "x", "xxxxx", "xg", "XY", "xx_", "xz", "rrb", "sq"]) {
      expect(() => getSwizzle([2, 7], keys, out)).toThrow();
    }
    expect(() => getSwizzle([2, 7], "xyx", out)).toThrow(RangeError);
    expect(() => getSwizzle(new Float32Array([2]), "xy", out)).toThrow(RangeError);
    expect(() => getSwizzle([2, undefined as unknown as number], "xy", out)).toThrow(TypeError);
    expect([...out]).toEqual([8, 9]);
  });
});

// Kept uncalled so invalid type examples are checked by TypeScript only.
function checkTypes(keys: string) {
  expectTypeOf(getSwizzle([1, 2], "xy")).toEqualTypeOf<Vec2Like>();
  expectTypeOf(getSwizzle([1, 2], "xyx")).toEqualTypeOf<Vec3Like>();
  expectTypeOf(getSwizzle([1, 2], "xyxy")).toEqualTypeOf<Vec4Like>();
  expectTypeOf(getSwizzle([1, 2], keys)).toEqualTypeOf<Vec2Like | Vec3Like | Vec4Like>();
  const out = { x: 0, y: 0, tag: true };
  expectTypeOf(getSwizzle([1, 2], "yx", out)).toEqualTypeOf<typeof out>();
  // @ts-expect-error Mixed component naming families.
  getSwizzle([1, 2], "xg");
  // @ts-expect-error Unavailable source component.
  getSwizzle([1, 2], "xz");
  // @ts-expect-error Output is too short for the mask.
  getSwizzle([1, 2], "xyx", out);
}
void checkTypes;

test.each([
  { width: 3, keys: "yx", expected: [8, 7, 3] },
  { width: 4, keys: "yx", expected: [8, 7, 3, 4] },
  { width: 4, keys: "yxy", expected: [8, 7, 8, 4] },
])("batches a $keys write into a width-$width array proxy", ({ width, keys, expected }) => {
  const snapshots: number[][] = [];
  const onChange = (vector: Iterable<number>) => snapshots.push([...vector]);
  const out =
    width === 3
      ? new ArrayProxyVec3([1, 2, 3], 0, 0, { onChange })
      : new GLArrayProxyVec4([1, 2, 3, 4], 0, 0, { onChange });

  expect(getSwizzle([7, 8], keys, out)).toBe(out);
  expect([...out]).toEqual(expected);
  expect(snapshots).toEqual([expected]);

  getSwizzle([7, 8], keys, out);
  expect(snapshots).toEqual([expected]);
});
