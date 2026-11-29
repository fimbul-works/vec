import { describe, expect, test } from "vitest";
import { Vec2 } from "./classes/vec2.js";
import { immutable2D } from "./immutable-2d.js";

describe("immutable2D", () => {
  test("creates a frozen Vec2 from array-like or object inputs", () => {
    const frozenFromArray = immutable2D([2, 4]);
    expect(frozenFromArray).toBeInstanceOf(Vec2);
    expect(Object.isFrozen(frozenFromArray)).toBe(true);
    expect(frozenFromArray.xy).toEqual([2, 4]);

    const frozenFromObj = immutable2D({ x: 5, y: 6 });
    expect(Object.isFrozen(frozenFromObj)).toBe(true);
    expect(frozenFromObj.xy).toEqual([5, 6]);

    expect(() => {
      // @ts-expect-error - immutable2D returns Readonly<Vec2>
      frozenFromArray.x = 1;
    }).toThrow();
  });
});
