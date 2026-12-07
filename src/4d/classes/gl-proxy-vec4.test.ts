import { describe, expect, test } from "vitest";
import { add4D } from "../add-4d.js";
import { GLProxyVec4 } from "./gl-proxy-vec4.js";
import { ProxyVec4 } from "./proxy-vec4.js";

function createCallbackProxy(initial: [number, number, number, number] = [0, 0, 0, 0]): {
  vec: GLProxyVec4;
  backing: [number, number, number, number];
} {
  const backing: [number, number, number, number] = [...initial];
  const vec = new GLProxyVec4(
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

describe("GLProxyVec4", () => {
  test("extends ProxyVec4 and reads/writes RGBA and STPQ component aliases", () => {
    const { vec, backing } = createCallbackProxy([1, 2, 3, 4]);
    expect(vec).toBeInstanceOf(ProxyVec4);
    expect(vec).toBeInstanceOf(GLProxyVec4);

    expect([vec.r, vec.g, vec.b, vec.a]).toEqual([1, 2, 3, 4]);
    expect([vec.s, vec.t, vec.p, vec.q]).toEqual([1, 2, 3, 4]);

    vec.r = 5;
    vec.g = 6;
    vec.b = 7;
    vec.a = 8;
    expect(vec.xyzw).toEqual([5, 6, 7, 8]);
    expect(backing).toEqual([5, 6, 7, 8]);

    vec.s = 9;
    vec.t = 10;
    vec.p = 11;
    vec.q = 12;
    expect(vec.xyzw).toEqual([9, 10, 11, 12]);
    expect(backing).toEqual([9, 10, 11, 12]);

    const color = vec.rgba;
    const texture = vec.stpq;
    expect(color).toEqual([9, 10, 11, 12]);
    expect(texture).toEqual([9, 10, 11, 12]);
    color[0] = 0;
    texture[1] = 0;
    expect(vec.xyzw).toEqual([9, 10, 11, 12]);

    vec.rgba = [13, 14, 15, 16];
    expect(vec.xyzw).toEqual([13, 14, 15, 16]);
    expect(backing).toEqual([13, 14, 15, 16]);

    vec.stpq = [17, 18, 19, 20];
    expect(vec.xyzw).toEqual([17, 18, 19, 20]);
    expect(backing).toEqual([17, 18, 19, 20]);

    expect(vec.toString()).toBe("GLProxyVec4(17, 18, 19, 20)");
  });

  test("apply mutates through setters and returns this", () => {
    const { vec, backing } = createCallbackProxy([1, 2, 3, 4]);
    expect(vec.apply(add4D, { x: 5, y: 6, z: 7, w: 8 })).toBe(vec);
    expect(backing).toEqual([6, 8, 10, 12]);
  });
});
