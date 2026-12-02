import { describe, expect, test } from "vitest";
import { add4D } from "../add-4d.js";
import { scale4D } from "../scale-4d.js";
import { ArrayProxyVec4 } from "./array-proxy-vec4.js";

describe("ArrayProxyVec4", () => {
  test("reads and writes color and texture coordinate aliases", () => {
    const target = new Float32Array([99, 1, 99, 2, 99, 3, 99, 4, 99]);
    const changes: number[][] = [];
    const vec = new ArrayProxyVec4(target, 1, 1, {
      onChange: (changed) => changes.push(changed.xyzw),
    });
    expect([vec.r, vec.g, vec.b, vec.a]).toEqual([1, 2, 3, 4]);
    expect([vec.s, vec.t, vec.p, vec.q]).toEqual([1, 2, 3, 4]);

    vec.r = 5;
    vec.g = 6;
    vec.b = 7;
    vec.a = 8;
    expect(vec.xyzw).toEqual([5, 6, 7, 8]);
    vec.s = 9;
    vec.t = 10;
    vec.p = 11;
    vec.q = 12;
    expect(vec.xyzw).toEqual([9, 10, 11, 12]);

    const color = vec.rgba;
    const texture = vec.stpq;
    expect(color).toEqual([9, 10, 11, 12]);
    expect(texture).toEqual([9, 10, 11, 12]);
    color[0] = 0;
    texture[1] = 0;
    expect(vec.xyzw).toEqual([9, 10, 11, 12]);

    changes.length = 0;
    vec.rgba = [13, 14, 15, 16];
    expect(vec.xyzw).toEqual([13, 14, 15, 16]);
    vec.stpq = [17, 18, 19, 20];
    expect(vec.xyzw).toEqual([17, 18, 19, 20]);
    expect([...target]).toEqual([99, 17, 99, 18, 99, 19, 99, 20, 99]);
    expect(changes).toEqual([
      [13, 14, 15, 16],
      [17, 18, 19, 20],
    ]);
  });

  test("uses offset and gap without disturbing unrelated entries", () => {
    const target = new Float32Array([99, 1, 99, 2, 99, 3, 99, 4, 99]);
    const v = new ArrayProxyVec4(target, 1, 1);
    expect(v.indexRange).toEqual([1, 7]);
    expect(v.offset).toBe(1);
    expect(v.xyzw).toEqual([1, 2, 3, 4]);
    expect([...v]).toEqual([1, 2, 3, 4]);
    expect(v.toObject()).toEqual({ x: 1, y: 2, z: 3, w: 4 });
    expect(v.toJSON()).toEqual({ x: 1, y: 2, z: 3, w: 4 });
    expect(v.toString()).toBe("ArrayProxyVec4(1, 2, 3, 4)");

    expect(v.apply(scale4D, 2)).toBe(v);
    expect([...target]).toEqual([99, 2, 99, 4, 99, 6, 99, 8, 99]);
  });

  test("validates offset, gap, and bounds on construction, bind, and offset change", () => {
    const v = new ArrayProxyVec4([0, 0, 0, 0, 1, 2, 2, 4], 0, 0);
    expect(v.magnitude).toBe(0);
    expect(v.magnitudeSq).toBe(0);
    v.offset = 4;
    expect(v.xyzw).toEqual([1, 2, 2, 4]);
    expect(v.magnitude).toBe(5);
    expect(v.magnitudeSq).toBe(25);

    v.bind([10, 20, 30, 40], 0, 0);
    expect(v.xyzw).toEqual([10, 20, 30, 40]);
    expect(() => {
      v.offset = 1;
    }).toThrow("Index out of bounds");
    expect(v.offset).toBe(0);

    expect(() => v.bind([1, 2, 3], 0, 0)).toThrow();
    expect(v.xyzw).toEqual([10, 20, 30, 40]);

    for (const [offset, gap] of [
      [0, 0],
      [-1, 0],
      [0, -1],
      [0.5, 0],
      [0, Number.NaN],
    ]) {
      expect(() => new ArrayProxyVec4([1, 2, 3], offset, gap)).toThrow();
    }
  });

  test("supports defaultValue, angles, and fires onChange atomically", () => {
    let changes = 0;
    const buf = new Float64Array(8);
    const v1 = new ArrayProxyVec4(buf, 0, 0, {
      defaultValue: { x: 1, y: 2, z: 2, w: 0 },
      onChange: () => {
        changes += 1;
      },
    });
    expect(changes).toBe(1);
    expect(v1.xyzw).toEqual([1, 2, 2, 0]);

    v1.apply(add4D, [0, 0, 0, 4]);
    expect(changes).toBe(2);
    expect(v1.xyzw).toEqual([1, 2, 2, 4]);

    // No-op write should not trigger onChange
    add4D(v1, [0, 0, 0, 0], v1);
    expect(changes).toBe(2);

    // Same value via x/y/z/w setters should not trigger onChange
    v1.x = 1;
    v1.y = 2;
    v1.z = 2;
    v1.w = 4;
    expect(changes).toBe(2);

    v1.magnitude = 10;
    expect(changes).toBe(3);
    expect(v1.xyzw).toEqual([2, 4, 4, 8]);

    v1.xyzw = [0, 0, 0, 1];
    expect(changes).toBe(4);
    expect(v1.angleW).toBeCloseTo(0);
    expect(v1.angleX).toBeCloseTo(Math.PI / 2);
    expect(v1.angleY).toBeCloseTo(Math.PI / 2);
    expect(v1.angleZ).toBeCloseTo(Math.PI / 2);

    const v2 = new ArrayProxyVec4([0, 0, 0, 0], 0, 0, { defaultValue: [7, 8, 9, 10] });
    expect(v2.xyzw).toEqual([7, 8, 9, 10]);

    const v3 = new ArrayProxyVec4([0, 0, 0, 0], 0, 0, { defaultValue: new Float32Array([11, 12, 13, 14]) });
    expect(v3.xyzw).toEqual([11, 12, 13, 14]);
  });
});
