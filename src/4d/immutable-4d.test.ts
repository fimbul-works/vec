import { describe, expect, test } from "vitest";
import { Vec4 } from "./classes/vec4.js";
import { immutable4D } from "./immutable-4d.js";

describe("immutable4D", () => {
  test("creates a frozen Vec4 from array-like or object inputs", () => {
    const frozenFromArray = immutable4D([2, 4, 6, 8]);
    expect(frozenFromArray).toBeInstanceOf(Vec4);
    expect(Object.isFrozen(frozenFromArray)).toBe(true);
    expect(frozenFromArray.xyzw).toEqual([2, 4, 6, 8]);

    const frozenFromObj = immutable4D({ x: 5, y: 6, z: 7, w: 8 });
    expect(Object.isFrozen(frozenFromObj)).toBe(true);
    expect(frozenFromObj.xyzw).toEqual([5, 6, 7, 8]);

    expect(() => {
      // @ts-expect-error - immutable4D returns Readonly<Vec4>
      frozenFromArray.x = 1;
    }).toThrow();
  });
});
