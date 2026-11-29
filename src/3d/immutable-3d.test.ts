import { describe, expect, test } from "vitest";
import { Vec3 } from "./classes/vec3.js";
import { immutable3D } from "./immutable-3d.js";

describe("immutable3D", () => {
  test("creates a frozen Vec3 from array-like or object inputs", () => {
    const frozenFromArray = immutable3D([2, 4, 6]);
    expect(frozenFromArray).toBeInstanceOf(Vec3);
    expect(Object.isFrozen(frozenFromArray)).toBe(true);
    expect(frozenFromArray.xyz).toEqual([2, 4, 6]);

    const frozenFromObj = immutable3D({ x: 5, y: 6, z: 7 });
    expect(Object.isFrozen(frozenFromObj)).toBe(true);
    expect(frozenFromObj.xyz).toEqual([5, 6, 7]);

    expect(() => {
      // @ts-expect-error - immutable3D returns Readonly<Vec3>
      frozenFromArray.x = 1;
    }).toThrow();
  });
});
