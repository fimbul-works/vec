import { describe, expect, test } from "vitest";
import { add3D } from "../add-3d.js";
import { GLVec3 } from "./gl-vec3.js";
import { Vec3 } from "./vec3.js";

describe("GLVec3", () => {
  test("extends Vec3 and reads/writes RGB and STP component aliases", () => {
    const vec = new GLVec3(1, 2, 3);
    expect(vec).toBeInstanceOf(Vec3);
    expect(vec).toBeInstanceOf(GLVec3);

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

    expect(vec.toString()).toBe("GLVec3(17, 18, 19)");
  });

  test("apply mutates in place and returns this", () => {
    const vec = new GLVec3(1, 2, 3);
    expect(vec.apply(add3D, [4, 5, 6])).toBe(vec);
    expect(vec.rgb).toEqual([5, 7, 9]);
  });
});
