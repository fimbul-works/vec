import { describe, expect, test } from "vitest";
import { add2D } from "../add-2d.js";
import { GLProxyVec2 } from "./gl-proxy-vec2.js";
import { ProxyVec2 } from "./proxy-vec2.js";

function createCallbackProxy(initial: [number, number] = [0, 0]): {
  vec: GLProxyVec2;
  backing: [number, number];
} {
  const backing: [number, number] = [...initial];
  const vec = new GLProxyVec2(
    () => backing[0],
    () => backing[1],
    (x) => {
      backing[0] = x;
    },
    (y) => {
      backing[1] = y;
    },
  );
  return { vec, backing };
}

describe("GLProxyVec2", () => {
  test("extends ProxyVec2 and reads/writes RG and ST component aliases", () => {
    const { vec, backing } = createCallbackProxy([1, 2]);
    expect(vec).toBeInstanceOf(ProxyVec2);
    expect(vec).toBeInstanceOf(GLProxyVec2);

    expect([vec.r, vec.g]).toEqual([1, 2]);
    expect([vec.s, vec.t]).toEqual([1, 2]);

    vec.r = 5;
    vec.g = 6;
    expect(vec.xy).toEqual([5, 6]);
    expect(backing).toEqual([5, 6]);

    vec.s = 9;
    vec.t = 10;
    expect(vec.xy).toEqual([9, 10]);
    expect(backing).toEqual([9, 10]);

    const color = vec.rg;
    const texture = vec.st;
    expect(color).toEqual([9, 10]);
    expect(texture).toEqual([9, 10]);
    color[0] = 0;
    texture[1] = 0;
    expect(vec.xy).toEqual([9, 10]);

    vec.rg = [13, 14];
    expect(vec.xy).toEqual([13, 14]);
    expect(backing).toEqual([13, 14]);

    vec.st = [17, 18];
    expect(vec.xy).toEqual([17, 18]);
    expect(backing).toEqual([17, 18]);

    expect(vec.toString()).toBe("GLProxyVec2(17, 18)");
  });

  test("apply mutates through setters and returns this", () => {
    const { vec, backing } = createCallbackProxy([1, 2]);
    expect(vec.apply(add2D, { x: 4, y: 5 })).toBe(vec);
    expect(backing).toEqual([5, 7]);
  });
});
