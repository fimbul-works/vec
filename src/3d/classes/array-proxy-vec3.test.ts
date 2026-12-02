import { describe, expect, test } from "vitest";
import { add3D } from "../add-3d.js";
import { scale3D } from "../scale-3d.js";
import { ArrayProxyVec3 } from "./array-proxy-vec3.js";

describe("ArrayProxyVec3", () => {
  test("reads and writes color and texture coordinate aliases", () => {
    const target = new Float32Array([99, 1, 99, 2, 99, 3, 99]);
    const changes: number[][] = [];
    const vec = new ArrayProxyVec3(target, 1, 1, {
      onChange: (changed) => changes.push(changed.xyz),
    });
    expect([vec.r, vec.g, vec.b]).toEqual([1, 2, 3]);
    expect([vec.s, vec.t, vec.p]).toEqual([1, 2, 3]);

    vec.r = 5;
    vec.g = 6;
    vec.b = 7;
    expect(vec.xyz).toEqual([5, 6, 7]);
    vec.s = 9;
    vec.t = 10;
    vec.p = 11;
    expect(vec.xyz).toEqual([9, 10, 11]);

    const color = vec.rgb;
    const texture = vec.stp;
    expect(color).toEqual([9, 10, 11]);
    expect(texture).toEqual([9, 10, 11]);
    color[0] = 0;
    texture[1] = 0;
    expect(vec.xyz).toEqual([9, 10, 11]);

    changes.length = 0;
    vec.rgb = [13, 14, 15];
    expect(vec.xyz).toEqual([13, 14, 15]);
    vec.stp = [17, 18, 19];
    expect(vec.xyz).toEqual([17, 18, 19]);
    expect([...target]).toEqual([99, 17, 99, 18, 99, 19, 99]);
    expect(changes).toEqual([
      [13, 14, 15],
      [17, 18, 19],
    ]);
  });

  test("uses offset and gap without disturbing unrelated entries", () => {
    const target = new Float32Array([99, 1, 99, 2, 99, 3, 99]);
    const v = new ArrayProxyVec3(target, 1, 1);
    expect(v.indexRange).toEqual([1, 5]);
    expect(v.offset).toBe(1);
    expect(v.xyz).toEqual([1, 2, 3]);
    expect([...v]).toEqual([1, 2, 3]);
    expect(v.toObject()).toEqual({ x: 1, y: 2, z: 3 });
    expect(v.toJSON()).toEqual({ x: 1, y: 2, z: 3 });
    expect(v.toString()).toBe("ArrayProxyVec3(1, 2, 3)");

    expect(v.apply(scale3D, 3)).toBe(v);
    expect([...target]).toEqual([99, 3, 99, 6, 99, 9, 99]);
  });

  test("validates offset, gap, and bounds on construction, bind, and offset change", () => {
    const v = new ArrayProxyVec3([0, 0, 0, 3, 4, 12], 0, 0);
    expect(v.magnitude).toBe(0);
    expect(v.magnitudeSq).toBe(0);
    v.offset = 3;
    expect(v.xyz).toEqual([3, 4, 12]);
    expect(v.magnitude).toBe(13);
    expect(v.magnitudeSq).toBe(169);

    v.bind([10, 20, 30], 0, 0);
    expect(v.xyz).toEqual([10, 20, 30]);
    expect(() => {
      v.offset = 1;
    }).toThrow("Index out of bounds");
    expect(v.offset).toBe(0);

    expect(() => v.bind([1, 2], 0, 0)).toThrow();
    expect(v.xyz).toEqual([10, 20, 30]);

    for (const [offset, gap] of [
      [0, 0],
      [-1, 0],
      [0, -1],
      [0.5, 0],
      [0, Number.NaN],
    ]) {
      expect(() => new ArrayProxyVec3([1, 2], offset, gap)).toThrow();
    }
  });

  test("supports defaultValue, angles, and fires onChange atomically", () => {
    let changes = 0;
    const buf = new Float64Array(6);
    const v1 = new ArrayProxyVec3(buf, 0, 0, {
      defaultValue: { x: 3, y: 4, z: 0 },
      onChange: () => {
        changes += 1;
      },
    });
    expect(changes).toBe(1);
    expect(v1.xyz).toEqual([3, 4, 0]);

    v1.apply(add3D, [0, 0, 12]);
    expect(changes).toBe(2);
    expect(v1.xyz).toEqual([3, 4, 12]);

    // No-op write should not trigger onChange
    add3D(v1, [0, 0, 0], v1);
    expect(changes).toBe(2);

    // Same value via x/y/z setters should not trigger onChange
    v1.x = 3;
    v1.y = 4;
    v1.z = 12;
    expect(changes).toBe(2);

    v1.magnitude = 26;
    expect(changes).toBe(3);
    expect(v1.xyz).toEqual([6, 8, 24]);

    v1.xyz = [1, 0, 0];
    expect(changes).toBe(4);
    expect(v1.angleX).toBeCloseTo(0);
    expect(v1.angleY).toBeCloseTo(Math.PI / 2);
    expect(v1.angleZ).toBeCloseTo(Math.PI / 2);

    const v2 = new ArrayProxyVec3([0, 0, 0], 0, 0, { defaultValue: [7, 8, 9] });
    expect(v2.xyz).toEqual([7, 8, 9]);

    const v3 = new ArrayProxyVec3([0, 0, 0], 0, 0, { defaultValue: new Float32Array([10, 11, 12]) });
    expect(v3.xyz).toEqual([10, 11, 12]);
  });
});
