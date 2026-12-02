import { describe, expect, test } from "vitest";
import { add4D } from "../add-4d.js";
import { Vec4 } from "./vec4.js";

describe("Vec4", () => {
  test("reads and writes color and texture coordinate aliases", () => {
    const vec = new Vec4(1, 2, 3, 4);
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

    vec.rgba = [13, 14, 15, 16];
    expect(vec.xyzw).toEqual([13, 14, 15, 16]);
    vec.stpq = [17, 18, 19, 20];
    expect(vec.xyzw).toEqual([17, 18, 19, 20]);
  });

  test("constructor variations", () => {
    const v0 = new Vec4();
    expect(v0.xyzw).toEqual([0, 0, 0, 0]);
    expect(v0.magnitude).toBe(0);

    const v1 = new Vec4(2);
    expect(v1.xyzw).toEqual([2, 0, 0, 0]);

    const v2 = new Vec4(2, 3);
    expect(v2.xyzw).toEqual([2, 3, 0, 0]);

    const v3 = new Vec4(2, 3, 4);
    expect(v3.xyzw).toEqual([2, 3, 4, 0]);

    const v4 = new Vec4(1, 2, 2, 4);
    expect(v4.x).toBe(1);
    expect(v4.y).toBe(2);
    expect(v4.z).toBe(2);
    expect(v4.w).toBe(4);
    expect(v4.magnitudeSq).toBe(25);
    expect(v4.magnitude).toBe(5);
  });

  test("static factories zero and one", () => {
    const z = Vec4.zero();
    expect(z).toBeInstanceOf(Vec4);
    expect(z.xyzw).toEqual([0, 0, 0, 0]);

    const o = Vec4.one();
    expect(o).toBeInstanceOf(Vec4);
    expect(o.xyzw).toEqual([1, 1, 1, 1]);
    expect(o.magnitude).toBe(2);
  });

  test("accessors, iteration, and serialization", () => {
    const v = new Vec4(1, 2, 2, 4);
    expect(v.xyzw).toEqual([1, 2, 2, 4]);
    v.xyzw = [2, 4, 4, 8];
    expect(v.magnitude).toBe(10);

    v.magnitude = 5;
    expect(v.x).toBeCloseTo(1);
    expect(v.y).toBeCloseTo(2);
    expect(v.z).toBeCloseTo(2);
    expect(v.w).toBeCloseTo(4);

    const zero = new Vec4(0, 0, 0, 0);
    zero.magnitude = 5;
    expect(zero.xyzw).toEqual([0, 0, 0, 0]);

    v.x = 0.1;
    v.y = 0.2;
    v.z = 0.3;
    v.w = 0.4;
    expect(v.xyzw).toEqual([0.1, 0.2, 0.3, 0.4]);
    v.xyzw = [1, 2, 3, 4];
    expect(v.xyzw).toEqual([1, 2, 3, 4]);

    expect([...v]).toEqual([1, 2, 3, 4]);
    expect(v.toObject()).toEqual({ x: 1, y: 2, z: 3, w: 4 });
    expect(v.toJSON()).toEqual({ x: 1, y: 2, z: 3, w: 4 });
    expect(v.toString()).toBe("Vec4(1, 2, 3, 4)");
  });

  test("angleX, angleY, angleZ, and angleW getters", () => {
    expect(new Vec4(1, 0, 0, 0).angleX).toBeCloseTo(0);
    expect(new Vec4(0, 1, 0, 0).angleX).toBeCloseTo(Math.PI / 2);
    expect(new Vec4(0, 1, 0, 0).angleY).toBeCloseTo(0);
    expect(new Vec4(0, 0, 1, 0).angleY).toBeCloseTo(Math.PI / 2);
    expect(new Vec4(0, 0, 1, 0).angleZ).toBeCloseTo(0);
    expect(new Vec4(0, 0, 0, 1).angleZ).toBeCloseTo(Math.PI / 2);
    expect(new Vec4(0, 0, 0, 1).angleW).toBeCloseTo(0);
    expect(new Vec4(1, 0, 0, 0).angleW).toBeCloseTo(Math.PI / 2);
  });

  test("apply mutates in place and returns this", () => {
    const v = new Vec4(1, 2, 3, 4);
    expect(v.apply(add4D, [5, 6, 7, 8])).toBe(v);
    expect(v.xyzw).toEqual([6, 8, 10, 12]);
  });
});
