import { describe, expect, test } from "vitest";
import { ArrayProxyVec4 } from "./array-proxy-vec4.js";
import { GLArrayProxyVec4 } from "./gl-array-proxy-vec4.js";

describe("GLArrayProxyVec4", () => {
  test("extends ArrayProxyVec4 and reads/writes RGBA and STPQ component aliases", () => {
    const target = new Float32Array([99, 1, 99, 2, 99, 3, 99, 4, 99]);
    const changes: number[][] = [];
    const vec = new GLArrayProxyVec4(target, 1, 1, {
      onChange: (changed) => changes.push(changed.xyzw),
    });

    expect(vec).toBeInstanceOf(ArrayProxyVec4);
    expect(vec).toBeInstanceOf(GLArrayProxyVec4);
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
    // No-op write should not trigger onChange
    vec.stpq = [17, 18, 19, 20];
    expect([...target]).toEqual([99, 17, 99, 18, 99, 19, 99, 20, 99]);
    expect(changes).toEqual([
      [13, 14, 15, 16],
      [17, 18, 19, 20],
    ]);

    expect(vec.toString()).toBe("GLArrayProxyVec4(17, 18, 19, 20)");
  });
});
