import { afterEach, describe, expect, test } from "vitest";
import { add3D } from "../add-3d.js";
import { ArrayProxyVec3 } from "../classes/array-proxy-vec3.js";
import { GLVec3 } from "../classes/gl-vec3.js";
import { Vec3 } from "../classes/vec3.js";
import type { ArrayVector3D } from "../types.js";
import { setVec3Constructor, write3D } from "./write-3d.js";

describe("write3D and setVec3Constructor", () => {
  afterEach(() => {
    setVec3Constructor(Vec3);
  });

  test("allocates Vec3 by default when out is omitted", () => {
    const v = write3D(3, 4, 5);
    expect(v).toBeInstanceOf(Vec3);
    expect(v).not.toBeInstanceOf(GLVec3);
    expect(v.xyz).toEqual([3, 4, 5]);
  });

  test("writes into all Vec3DLike targets when out is provided", () => {
    const v = new Vec3();
    expect(write3D(1, 2, 3, v)).toBe(v);
    expect(v.xyz).toEqual([1, 2, 3]);

    const obj = { x: 0, y: 0, z: 0 };
    expect(write3D(4, 5, 6, obj)).toBe(obj);
    expect(obj).toEqual({ x: 4, y: 5, z: 6 });

    let changes = 0;
    const proxy = new ArrayProxyVec3([0, 0, 0], 0, 0, {
      onChange: () => {
        changes += 1;
      },
    });
    expect(write3D(7, 8, 9, proxy)).toBe(proxy);
    expect(proxy.xyz).toEqual([7, 8, 9]);
    expect(changes).toBe(1);

    const tuple: ArrayVector3D = [0, 0, 0];
    expect(write3D(10, 11, 12, tuple)).toBe(tuple);
    expect(tuple).toEqual([10, 11, 12]);

    const f32 = new Float32Array(3);
    expect(write3D(13, 14, 15, f32)).toBe(f32);
    expect([...f32]).toEqual([13, 14, 15]);

    const f64 = new Float64Array(3);
    expect(write3D(16, 17, 18, f64)).toBe(f64);
    expect([...f64]).toEqual([16, 17, 18]);
  });

  test("setVec3Constructor changes newly constructed vectors in write3D and operators like add3D", () => {
    setVec3Constructor(GLVec3);

    const created = write3D(1, 2, 3);
    expect(created).toBeInstanceOf(Vec3);
    expect(created).toBeInstanceOf(GLVec3);
    expect((created as GLVec3).rgb).toEqual([1, 2, 3]);
    expect((created as GLVec3).stp).toEqual([1, 2, 3]);

    const summed = add3D([1, 2, 3], [4, 5, 6]);
    expect(summed).toBeInstanceOf(GLVec3);
    expect((summed as GLVec3).r).toBe(5);
    expect((summed as GLVec3).g).toBe(7);
    expect((summed as GLVec3).b).toBe(9);
    expect((summed as GLVec3).s).toBe(5);
    expect((summed as GLVec3).t).toBe(7);
    expect((summed as GLVec3).p).toBe(9);
    expect((summed as GLVec3).rgb).toEqual([5, 7, 9]);
    expect((summed as GLVec3).stp).toEqual([5, 7, 9]);

    setVec3Constructor(Vec3);
    const reset = add3D([1, 2, 3], [4, 5, 6]);
    expect(reset).toBeInstanceOf(Vec3);
    expect(reset).not.toBeInstanceOf(GLVec3);
  });

  test("setVec3Constructor should throw when passed a non-constructor", () => {
    // @ts-expect-error
    expect(() => setVec3Constructor({})).toThrow();
  });
});
