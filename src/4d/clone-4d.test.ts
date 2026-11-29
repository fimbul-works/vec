import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { clone4D } from "./clone-4d.js";

describe("clone4D", () => {
  test("clones any Vec4DLike into a new Vec4", () => {
    const src = new Vec4(1, 2, 3, 4);
    const cloned = clone4D(src);
    expect(cloned).toBeInstanceOf(Vec4);
    expect(cloned).not.toBe(src);
    expect(cloned.xyzw).toEqual([1, 2, 3, 4]);

    expect(clone4D({ x: 5, y: 6, z: 7, w: 8 }).xyzw).toEqual([5, 6, 7, 8]);
    expect(clone4D([7, 8, 9, 10]).xyzw).toEqual([7, 8, 9, 10]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out: [number, number, number, number] = [0, 0, 0, 0];
    expect(clone4D({ x: 1, y: 2, z: 3, w: 4 }, out)).toBe(out);
    expect(out).toEqual([1, 2, 3, 4]);

    const v = new Vec4(1, 2, 3, 4);
    expect(clone4D(v, v)).toBe(v);
    expect(v.xyzw).toEqual([1, 2, 3, 4]);
  });
});
