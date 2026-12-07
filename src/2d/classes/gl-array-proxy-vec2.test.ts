import { describe, expect, test } from "vitest";
import { ArrayProxyVec2 } from "./array-proxy-vec2.js";
import { GLArrayProxyVec2 } from "./gl-array-proxy-vec2.js";

describe("GLArrayProxyVec2", () => {
  test("extends ArrayProxyVec2 and reads/writes RG and ST component aliases", () => {
    const target = new Float32Array([99, 1, 99, 2, 99]);
    const changes: number[][] = [];
    const vec = new GLArrayProxyVec2(target, 1, 1, {
      onChange: (changed) => changes.push(changed.xy),
    });

    expect(vec).toBeInstanceOf(ArrayProxyVec2);
    expect(vec).toBeInstanceOf(GLArrayProxyVec2);
    expect([vec.r, vec.g]).toEqual([1, 2]);
    expect([vec.s, vec.t]).toEqual([1, 2]);

    vec.r = 5;
    vec.g = 6;
    expect(vec.xy).toEqual([5, 6]);
    vec.s = 9;
    vec.t = 10;
    expect(vec.xy).toEqual([9, 10]);

    const color = vec.rg;
    const texture = vec.st;
    expect(color).toEqual([9, 10]);
    expect(texture).toEqual([9, 10]);
    color[0] = 0;
    texture[1] = 0;
    expect(vec.xy).toEqual([9, 10]);

    changes.length = 0;
    vec.rg = [13, 14];
    expect(vec.xy).toEqual([13, 14]);
    vec.st = [17, 18];
    expect(vec.xy).toEqual([17, 18]);
    // No-op write should not trigger onChange
    vec.st = [17, 18];
    expect([...target]).toEqual([99, 17, 99, 18, 99]);
    expect(changes).toEqual([
      [13, 14],
      [17, 18],
    ]);

    expect(vec.toString()).toBe("GLArrayProxyVec2(17, 18)");
  });
});
