import { describe, expect, test } from "vitest";
import { add3D } from "../add-3d.js";
import { ProxyVec3 } from "./proxy-vec3.js";

function createCallbackProxy(initial: [number, number, number] = [0, 0, 0]): {
  vec: ProxyVec3;
  backing: [number, number, number];
} {
  const backing: [number, number, number] = [...initial];
  const vec = new ProxyVec3(
    () => backing[0],
    () => backing[1],
    () => backing[2],
    (x) => {
      backing[0] = x;
    },
    (y) => {
      backing[1] = y;
    },
    (z) => {
      backing[2] = z;
    },
  );
  return { vec, backing };
}

describe("ProxyVec3", () => {
  test("reads and writes color and texture coordinate aliases", () => {
    const { vec, backing } = createCallbackProxy([1, 2, 3]);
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
    expect(backing).toEqual([17, 18, 19]);
  });

  test("reads and writes through callbacks without magnitude caching", () => {
    const { vec, backing } = createCallbackProxy([3, 4, 12]);
    expect(vec.x).toBe(3);
    expect(vec.y).toBe(4);
    expect(vec.z).toBe(12);
    expect(vec.magnitude).toBe(13);
    expect(vec.magnitudeSq).toBe(169);

    backing[0] = 6;
    backing[1] = 8;
    backing[2] = 0;
    expect(vec.magnitude).toBe(10);
    expect(vec.magnitudeSq).toBe(100);

    vec.magnitude = 5;
    expect(backing[0]).toBeCloseTo(3);
    expect(backing[1]).toBeCloseTo(4);
    expect(backing[2]).toBeCloseTo(0);

    const zero = createCallbackProxy([0, 0, 0]);
    zero.vec.magnitude = 5;
    expect(zero.backing).toEqual([0, 0, 0]);

    vec.x = 1;
    vec.y = 2;
    vec.z = 3;
    expect(vec.xyz).toEqual([1, 2, 3]);
    vec.xyz = [4, 5, 6];
    expect(backing).toEqual([4, 5, 6]);

    vec.xyz = [1, 0, 0];
    expect(vec.angleX).toBeCloseTo(0);
    expect(vec.angleY).toBeCloseTo(Math.PI / 2);
    expect(vec.angleZ).toBeCloseTo(Math.PI / 2);

    vec.xyz = [2, 5, 8];
    expect([...vec]).toEqual([2, 5, 8]);
    expect(vec.toObject()).toEqual({ x: 2, y: 5, z: 8 });
    expect(vec.toJSON()).toEqual({ x: 2, y: 5, z: 8 });
    expect(vec.toString()).toBe("ProxyVec3(2, 5, 8)");
  });

  test("apply mutates through setters and returns this", () => {
    const { vec, backing } = createCallbackProxy([1, 2, 3]);
    expect(vec.apply(add3D, { x: 4, y: 5, z: 6 })).toBe(vec);
    expect(backing).toEqual([5, 7, 9]);
  });
});
