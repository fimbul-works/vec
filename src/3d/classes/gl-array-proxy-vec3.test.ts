import { describe, expect, test } from "vitest";
import { ArrayProxyVec3 } from "./array-proxy-vec3.js";
import { GLArrayProxyVec3 } from "./gl-array-proxy-vec3.js";

describe("GLArrayProxyVec3", () => {
  test("extends ArrayProxyVec3 and reads/writes RGB and STP component aliases", () => {
    const target = new Float32Array([99, 1, 99, 2, 99, 3, 99]);
    const changes: number[][] = [];
    const vec = new GLArrayProxyVec3(target, 1, 1, {
      onChange: (changed) => changes.push(changed.xyz),
    });

    expect(vec).toBeInstanceOf(ArrayProxyVec3);
    expect(vec).toBeInstanceOf(GLArrayProxyVec3);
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
    // No-op write should not trigger onChange
    vec.stp = [17, 18, 19];
    expect([...target]).toEqual([99, 17, 99, 18, 99, 19, 99]);
    expect(changes).toEqual([
      [13, 14, 15],
      [17, 18, 19],
    ]);

    expect(vec.toString()).toBe("GLArrayProxyVec3(17, 18, 19)");
  });
});
