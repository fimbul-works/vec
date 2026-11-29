import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { copy2D } from "./copy-2d.js";

describe("copy2D", () => {
  test("copies source components into target and returns target", () => {
    const target = new Vec2();
    expect(copy2D(target, [7, 8])).toBe(target);
    expect(target.xy).toEqual([7, 8]);

    const tupleOut: [number, number] = [0, 0];
    expect(copy2D(tupleOut, { x: 9, y: 10 })).toBe(tupleOut);
    expect(tupleOut).toEqual([9, 10]);
  });

  test("handles aliasing when target and source are the same", () => {
    const v = new Vec2(3, 4);
    expect(copy2D(v, v)).toBe(v);
    expect(v.xy).toEqual([3, 4]);
  });
});
