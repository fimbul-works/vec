import { afterEach, describe, expect, test } from "vitest";
import { add4D } from "../add-4d.js";
import { ArrayProxyVec4 } from "../classes/array-proxy-vec4.js";
import { GLVec4 } from "../classes/gl-vec4.js";
import { Vec4 } from "../classes/vec4.js";
import type { ArrayVector4D } from "../types.js";
import { setVec4Constructor, write4D } from "./write-4d.js";

describe("write4D and setVec4Constructor", () => {
  afterEach(() => {
    setVec4Constructor(Vec4);
  });

  test("allocates Vec4 by default when out is omitted", () => {
    const v = write4D(1, 2, 3, 4);
    expect(v).toBeInstanceOf(Vec4);
    expect(v).not.toBeInstanceOf(GLVec4);
    expect(v.xyzw).toEqual([1, 2, 3, 4]);
  });

  test("writes into all Vec4DLike targets when out is provided", () => {
    const v = new Vec4();
    expect(write4D(1, 2, 3, 4, v)).toBe(v);
    expect(v.xyzw).toEqual([1, 2, 3, 4]);

    const obj = { x: 0, y: 0, z: 0, w: 0 };
    expect(write4D(5, 6, 7, 8, obj)).toBe(obj);
    expect(obj).toEqual({ x: 5, y: 6, z: 7, w: 8 });

    let changes = 0;
    const proxy = new ArrayProxyVec4([0, 0, 0, 0], 0, 0, {
      onChange: () => {
        changes += 1;
      },
    });
    expect(write4D(9, 10, 11, 12, proxy)).toBe(proxy);
    expect(proxy.xyzw).toEqual([9, 10, 11, 12]);
    expect(changes).toBe(1);

    const tuple: ArrayVector4D = [0, 0, 0, 0];
    expect(write4D(13, 14, 15, 16, tuple)).toBe(tuple);
    expect(tuple).toEqual([13, 14, 15, 16]);

    const f32 = new Float32Array(4);
    expect(write4D(17, 18, 19, 20, f32)).toBe(f32);
    expect([...f32]).toEqual([17, 18, 19, 20]);

    const f64 = new Float64Array(4);
    expect(write4D(21, 22, 23, 24, f64)).toBe(f64);
    expect([...f64]).toEqual([21, 22, 23, 24]);
  });

  test("setVec4Constructor changes newly constructed vectors in write4D and operators like add4D", () => {
    setVec4Constructor(GLVec4);

    const created = write4D(1, 2, 3, 4);
    expect(created).toBeInstanceOf(Vec4);
    expect(created).toBeInstanceOf(GLVec4);
    expect((created as GLVec4).rgba).toEqual([1, 2, 3, 4]);
    expect((created as GLVec4).stpq).toEqual([1, 2, 3, 4]);

    const summed = add4D([1, 2, 3, 4], [5, 6, 7, 8]);
    expect(summed).toBeInstanceOf(GLVec4);
    expect((summed as GLVec4).r).toBe(6);
    expect((summed as GLVec4).g).toBe(8);
    expect((summed as GLVec4).b).toBe(10);
    expect((summed as GLVec4).a).toBe(12);
    expect((summed as GLVec4).s).toBe(6);
    expect((summed as GLVec4).t).toBe(8);
    expect((summed as GLVec4).p).toBe(10);
    expect((summed as GLVec4).q).toBe(12);
    expect((summed as GLVec4).rgba).toEqual([6, 8, 10, 12]);
    expect((summed as GLVec4).stpq).toEqual([6, 8, 10, 12]);

    setVec4Constructor(Vec4);
    const reset = add4D([1, 2, 3, 4], [5, 6, 7, 8]);
    expect(reset).toBeInstanceOf(Vec4);
    expect(reset).not.toBeInstanceOf(GLVec4);
  });

  test("setVec4Constructor should throw when passed a non-constructor", () => {
    // @ts-expect-error
    expect(() => setVec4Constructor({})).toThrow();
  });
});
