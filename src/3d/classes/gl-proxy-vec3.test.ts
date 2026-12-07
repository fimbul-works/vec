import { describe, expect, test } from "vitest";
import { add3D } from "../add-3d.js";
import { GLProxyVec3 } from "./gl-proxy-vec3.js";
import { ProxyVec3 } from "./proxy-vec3.js";

function createCallbackProxy(initial: [number, number, number] = [0, 0, 0]): {
  vec: GLProxyVec3;
  backing: [number, number, number];
} {
  const backing: [number, number, number] = [...initial];
  const vec = new GLProxyVec3(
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

describe("GLProxyVec3", () => {
  test("extends ProxyVec3 and reads/writes RGB and STP component aliases", () => {
    const { vec, backing } = createCallbackProxy([1, 2, 3]);
    expect(vec).toBeInstanceOf(ProxyVec3);
    expect(vec).toBeInstanceOf(GLProxyVec3);

    expect([vec.r, vec.g, vec.b]).toEqual([1, 2, 3]);
    expect([vec.s, vec.t, vec.p]).toEqual([1, 2, 3]);

    vec.r = 5;
    vec.g = 6;
    vec.b = 7;
    expect(vec.xyz).toEqual([5, 6, 7]);
    expect(backing).toEqual([5, 6, 7]);

    vec.s = 9;
    vec.t = 10;
    vec.p = 11;
    expect(vec.xyz).toEqual([9, 10, 11]);
    expect(backing).toEqual([9, 10, 11]);

    const color = vec.rgb;
    const texture = vec.stp;
    expect(color).toEqual([9, 10, 11]);
    expect(texture).toEqual([9, 10, 11]);
    color[0] = 0;
    texture[1] = 0;
    expect(vec.xyz).toEqual([9, 10, 11]);

    vec.rgb = [13, 14, 15];
    expect(vec.xyz).toEqual([13, 14, 15]);
    expect(backing).toEqual([13, 14, 15]);

    vec.stp = [17, 18, 19];
    expect(vec.xyz).toEqual([17, 18, 19]);
    expect(backing).toEqual([17, 18, 19]);

    expect(vec.toString()).toBe("GLProxyVec3(17, 18, 19)");
  });

  test("apply mutates through setters and returns this", () => {
    const { vec, backing } = createCallbackProxy([1, 2, 3]);
    expect(vec.apply(add3D, { x: 4, y: 5, z: 6 })).toBe(vec);
    expect(backing).toEqual([5, 7, 9]);
  });
});
