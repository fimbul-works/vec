import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { clone2D } from "./clone-2d.js";

describe("clone2D", () => {
  test("clones any Vec2DLike into a new Vec2", () => {
    const src = new Vec2(3, 4);
    const cloned = clone2D(src);
    expect(cloned).toBeInstanceOf(Vec2);
    expect(cloned).not.toBe(src);
    expect(cloned.xy).toEqual([3, 4]);

    expect(clone2D({ x: 5, y: 6 }).xy).toEqual([5, 6]);
    expect(clone2D([7, 8]).xy).toEqual([7, 8]);
  });

  test("writes into explicit out and handles aliasing", () => {
    const out: [number, number] = [0, 0];
    expect(clone2D({ x: 1, y: 2 }, out)).toBe(out);
    expect(out).toEqual([1, 2]);

    const v = new Vec2(3, 4);
    expect(clone2D(v, v)).toBe(v);
    expect(v.xy).toEqual([3, 4]);
  });
});
