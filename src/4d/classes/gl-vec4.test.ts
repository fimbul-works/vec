import { describe, expect, test } from "vitest";
import { add4D } from "../add-4d.js";
import { GLVec4 } from "./gl-vec4.js";
import { Vec4 } from "./vec4.js";

describe("GLVec4", () => {
  test("extends Vec4 and reads/writes RGBA and STPQ component aliases", () => {
    const vec = new GLVec4(1, 2, 3, 4);
    expect(vec).toBeInstanceOf(Vec4);
    expect(vec).toBeInstanceOf(GLVec4);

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

    expect(vec.toString()).toBe("GLVec4(17, 18, 19, 20)");
  });

  test("apply mutates in place and returns this", () => {
    const vec = new GLVec4(1, 2, 3, 4);
    expect(vec.apply(add4D, [5, 6, 7, 8])).toBe(vec);
    expect(vec.rgba).toEqual([6, 8, 10, 12]);
  });
});
