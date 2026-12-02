import { describe, expect, test } from "vitest";
import { add4D } from "../add-4d.js";
import { ProxyVec4 } from "./proxy-vec4.js";

function createCallbackProxy(initial: [number, number, number, number] = [0, 0, 0, 0]): {
  vec: ProxyVec4;
  backing: [number, number, number, number];
} {
  const backing: [number, number, number, number] = [...initial];
  const vec = new ProxyVec4(
    () => backing[0],
    () => backing[1],
    () => backing[2],
    () => backing[3],
    (x) => {
      backing[0] = x;
    },
    (y) => {
      backing[1] = y;
    },
    (z) => {
      backing[2] = z;
    },
    (w) => {
      backing[3] = w;
    },
  );
  return { vec, backing };
}

describe("ProxyVec4", () => {
  test("reads and writes color and texture coordinate aliases", () => {
    const { vec, backing } = createCallbackProxy([1, 2, 3, 4]);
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
    expect(backing).toEqual([17, 18, 19, 20]);
  });

  test("reads and writes through callbacks without magnitude caching", () => {
    const { vec, backing } = createCallbackProxy([1, 2, 2, 4]);
    expect(vec.x).toBe(1);
    expect(vec.y).toBe(2);
    expect(vec.z).toBe(2);
    expect(vec.w).toBe(4);
    expect(vec.magnitude).toBe(5);
    expect(vec.magnitudeSq).toBe(25);

    backing[0] = 2;
    backing[1] = 4;
    backing[2] = 4;
    backing[3] = 8;
    expect(vec.magnitude).toBe(10);
    expect(vec.magnitudeSq).toBe(100);

    vec.magnitude = 5;
    expect(backing[0]).toBeCloseTo(1);
    expect(backing[1]).toBeCloseTo(2);
    expect(backing[2]).toBeCloseTo(2);
    expect(backing[3]).toBeCloseTo(4);

    const zero = createCallbackProxy([0, 0, 0, 0]);
    zero.vec.magnitude = 5;
    expect(zero.backing).toEqual([0, 0, 0, 0]);

    vec.x = 1;
    vec.y = 2;
    vec.z = 3;
    vec.w = 4;
    expect(vec.xyzw).toEqual([1, 2, 3, 4]);
    vec.xyzw = [5, 6, 7, 8];
    expect(backing).toEqual([5, 6, 7, 8]);

    vec.xyzw = [0, 0, 0, 1];
    expect(vec.angleW).toBeCloseTo(0);
    expect(vec.angleX).toBeCloseTo(Math.PI / 2);
    expect(vec.angleY).toBeCloseTo(Math.PI / 2);
    expect(vec.angleZ).toBeCloseTo(Math.PI / 2);

    vec.xyzw = [2, 5, 8, 11];
    expect([...vec]).toEqual([2, 5, 8, 11]);
    expect(vec.toObject()).toEqual({ x: 2, y: 5, z: 8, w: 11 });
    expect(vec.toJSON()).toEqual({ x: 2, y: 5, z: 8, w: 11 });
    expect(vec.toString()).toBe("ProxyVec4(2, 5, 8, 11)");
  });

  test("apply mutates through setters and returns this", () => {
    const { vec, backing } = createCallbackProxy([1, 2, 3, 4]);
    expect(vec.apply(add4D, { x: 5, y: 6, z: 7, w: 8 })).toBe(vec);
    expect(backing).toEqual([6, 8, 10, 12]);
  });
});
