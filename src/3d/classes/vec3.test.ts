import { describe, expect, test } from "vitest";
import { add3D } from "../add-3d.js";
import { Vec3 } from "./vec3.js";

describe("Vec3", () => {
  test("reads and writes color and texture coordinate aliases", () => {
    const vec = new Vec3(1, 2, 3);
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

    vec.rgb = [13, 14, 15];
    expect(vec.xyz).toEqual([13, 14, 15]);
    vec.stp = [17, 18, 19];
    expect(vec.xyz).toEqual([17, 18, 19]);
  });

  test("constructor variations", () => {
    const v0 = new Vec3();
    expect(v0.x).toBe(0);
    expect(v0.y).toBe(0);
    expect(v0.z).toBe(0);
    expect(v0.magnitude).toBe(0);

    const v1 = new Vec3(2);
    expect(v1.xyz).toEqual([2, 0, 0]);

    const v2 = new Vec3(2, 3);
    expect(v2.xyz).toEqual([2, 3, 0]);

    const v3 = new Vec3(3, 4, 12);
    expect(v3.x).toBe(3);
    expect(v3.y).toBe(4);
    expect(v3.z).toBe(12);
    expect(v3.magnitude).toBe(13);
    expect(v3.magnitudeSq).toBe(169);
  });

  test("static factories zero and one", () => {
    const z = Vec3.zero();
    expect(z).toBeInstanceOf(Vec3);
    expect(z.xyz).toEqual([0, 0, 0]);

    const o = Vec3.one();
    expect(o).toBeInstanceOf(Vec3);
    expect(o.xyz).toEqual([1, 1, 1]);
    expect(o.magnitude).toBeCloseTo(Math.sqrt(3));
  });

  test("accessors, iteration, and serialization", () => {
    const v = new Vec3(3, 4, 12);
    expect(v.xyz).toEqual([3, 4, 12]);
    v.xyz = [6, 8, 0];
    expect(v.x).toBe(6);
    expect(v.y).toBe(8);
    expect(v.z).toBe(0);
    expect(v.magnitude).toBe(10);

    v.magnitude = 5;
    expect(v.x).toBeCloseTo(3);
    expect(v.y).toBeCloseTo(4);
    expect(v.z).toBeCloseTo(0);

    const zero = new Vec3(0, 0, 0);
    zero.magnitude = 5;
    expect(zero.xyz).toEqual([0, 0, 0]);

    v.x = 0.1;
    v.y = 0.2;
    v.z = 0.3;
    expect(v.xyz).toEqual([0.1, 0.2, 0.3]);
    v.xyz = [1, 2, 3];
    expect(v.xyz).toEqual([1, 2, 3]);

    expect([...v]).toEqual([1, 2, 3]);
    expect(v.toObject()).toEqual({ x: 1, y: 2, z: 3 });
    expect(v.toJSON()).toEqual({ x: 1, y: 2, z: 3 });
    expect(v.toString()).toBe("Vec3(1, 2, 3)");
  });

  test("angleX, angleY, and angleZ getters", () => {
    expect(new Vec3(1, 0, 0).angleX).toBeCloseTo(0);
    expect(new Vec3(0, 1, 0).angleX).toBeCloseTo(Math.PI / 2);
    expect(new Vec3(0, 1, 0).angleY).toBeCloseTo(0);
    expect(new Vec3(0, 0, 1).angleY).toBeCloseTo(Math.PI / 2);
    expect(new Vec3(0, 0, 1).angleZ).toBeCloseTo(0);
    expect(new Vec3(1, 0, 0).angleZ).toBeCloseTo(Math.PI / 2);
  });

  test("apply mutates in place and returns this", () => {
    const v = new Vec3(1, 2, 3);
    expect(v.apply(add3D, [4, 5, 6])).toBe(v);
    expect(v.xyz).toEqual([5, 7, 9]);
  });
});
