import { afterEach, describe, expect, test } from "vitest";
import { add2D } from "../add-2d.js";
import { ArrayProxyVec2 } from "../classes/array-proxy-vec2.js";
import { GLVec2 } from "../classes/gl-vec2.js";
import { Vec2 } from "../classes/vec2.js";
import type { ArrayVector2D } from "../types.js";
import { setVec2Constructor, write2D } from "./write-2d.js";

describe("write2D and setVec2Constructor", () => {
  afterEach(() => {
    setVec2Constructor(Vec2);
  });

  test("allocates Vec2 by default when out is omitted", () => {
    const v = write2D(3, 4);
    expect(v).toBeInstanceOf(Vec2);
    expect(v).not.toBeInstanceOf(GLVec2);
    expect(v.xy).toEqual([3, 4]);
  });

  test("writes into all Vec2DLike targets when out is provided", () => {
    const v = new Vec2();
    expect(write2D(1, 2, v)).toBe(v);
    expect(v.xy).toEqual([1, 2]);

    const obj = { x: 0, y: 0 };
    expect(write2D(3, 4, obj)).toBe(obj);
    expect(obj).toEqual({ x: 3, y: 4 });

    let changes = 0;
    const proxy = new ArrayProxyVec2([0, 0], 0, 0, {
      onChange: () => {
        changes += 1;
      },
    });
    expect(write2D(5, 6, proxy)).toBe(proxy);
    expect(proxy.xy).toEqual([5, 6]);
    expect(changes).toBe(1);

    const tuple: ArrayVector2D = [0, 0];
    expect(write2D(7, 8, tuple)).toBe(tuple);
    expect(tuple).toEqual([7, 8]);

    const f32 = new Float32Array(2);
    expect(write2D(9, 10, f32)).toBe(f32);
    expect([...f32]).toEqual([9, 10]);

    const f64 = new Float64Array(2);
    expect(write2D(11, 12, f64)).toBe(f64);
    expect([...f64]).toEqual([11, 12]);
  });

  test("setVec2Constructor changes newly constructed vectors in write2D and operators like add2D", () => {
    setVec2Constructor(GLVec2);

    const created = write2D(1, 2);
    expect(created).toBeInstanceOf(Vec2);
    expect(created).toBeInstanceOf(GLVec2);
    expect((created as GLVec2).rg).toEqual([1, 2]);
    expect((created as GLVec2).st).toEqual([1, 2]);

    const summed = add2D([1, 2], [3, 4]);
    expect(summed).toBeInstanceOf(GLVec2);
    expect((summed as GLVec2).r).toBe(4);
    expect((summed as GLVec2).g).toBe(6);
    expect((summed as GLVec2).s).toBe(4);
    expect((summed as GLVec2).t).toBe(6);
    expect((summed as GLVec2).rg).toEqual([4, 6]);
    expect((summed as GLVec2).st).toEqual([4, 6]);

    setVec2Constructor(Vec2);
    const reset = add2D([1, 2], [3, 4]);
    expect(reset).toBeInstanceOf(Vec2);
    expect(reset).not.toBeInstanceOf(GLVec2);
  });

  test("setVec2onstructor should throw when passed a non-constructor", () => {
    // @ts-expect-error
    expect(() => setVec2Constructor({})).toThrow();
  });
});
