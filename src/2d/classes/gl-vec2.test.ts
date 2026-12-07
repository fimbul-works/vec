import { describe, expect, test } from "vitest";
import { add2D } from "../add-2d.js";
import { GLVec2 } from "./gl-vec2.js";
import { Vec2 } from "./vec2.js";

describe("GLVec2", () => {
  test("extends Vec2 and reads/writes RG and ST component aliases", () => {
    const vec = new GLVec2(1, 2);
    expect(vec).toBeInstanceOf(Vec2);
    expect(vec).toBeInstanceOf(GLVec2);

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

    vec.rg = [13, 14];
    expect(vec.xy).toEqual([13, 14]);
    vec.st = [17, 18];
    expect(vec.xy).toEqual([17, 18]);

    expect(vec.toString()).toBe("GLVec2(17, 18)");
  });

  test("apply mutates in place and returns this", () => {
    const vec = new GLVec2(1, 2);
    expect(vec.apply(add2D, [3, 4])).toBe(vec);
    expect(vec.rg).toEqual([4, 6]);
  });
});
