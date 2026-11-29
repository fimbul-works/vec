import { describe, expect, test } from "vitest";
import { add2D } from "../add-2d.js";
import { scale2D } from "../scale-2d.js";
import { ArrayProxyVec2 } from "./array-proxy-vec2.js";

describe("ArrayProxyVec2", () => {
  test("uses offset and gap without disturbing unrelated entries", () => {
    const target = new Float32Array([99, 1, 99, 2, 99]);
    const v = new ArrayProxyVec2(target, 1, 1);
    expect(v.indexRange).toEqual([1, 3]);
    expect(v.offset).toBe(1);
    expect(v.xy).toEqual([1, 2]);
    expect([...v]).toEqual([1, 2]);
    expect(v.toObject()).toEqual({ x: 1, y: 2 });
    expect(v.toJSON()).toEqual({ x: 1, y: 2 });
    expect(v.toString()).toBe("ArrayProxyVec2(1, 2)");

    expect(v.apply(scale2D, 3)).toBe(v);
    expect([...target]).toEqual([99, 3, 99, 6, 99]);
  });

  test("validates offset, gap, and bounds on construction, bind, and offset change", () => {
    const v = new ArrayProxyVec2([0, 0, 3, 4], 0, 0);
    expect(v.magnitude).toBe(0);
    expect(v.magnitudeSq).toBe(0);
    v.offset = 2;
    expect(v.xy).toEqual([3, 4]);
    expect(v.magnitude).toBe(5);
    expect(v.magnitudeSq).toBe(25);

    v.bind([10, 20], 0, 0);
    expect(v.xy).toEqual([10, 20]);
    expect(() => {
      v.offset = 1;
    }).toThrow("Index out of bounds");
    expect(v.offset).toBe(0);

    expect(() => v.bind([1], 0, 0)).toThrow();
    expect(v.xy).toEqual([10, 20]);

    for (const [offset, gap] of [
      [0, 0],
      [-1, 0],
      [0, -1],
      [0.5, 0],
      [0, Number.NaN],
    ]) {
      expect(() => new ArrayProxyVec2([1], offset, gap)).toThrow();
    }
  });

  test("supports defaultValue for all Vec2DLike types and fires onChange atomically", () => {
    let changes = 0;
    const buf = new Float64Array(4);
    const v1 = new ArrayProxyVec2(buf, 0, 0, {
      defaultValue: { x: 3, y: 4 },
      onChange: () => {
        changes += 1;
      },
    });
    expect(changes).toBe(1);
    expect(v1.xy).toEqual([3, 4]);

    v1.apply(add2D, [1, 2]);
    expect(changes).toBe(2);
    expect(v1.xy).toEqual([4, 6]);

    // No-op write should not trigger onChange
    add2D(v1, [0, 0], v1);
    expect(changes).toBe(2);

    // Same value via x/y setters should not trigger onChange
    v1.x = 4;
    v1.y = 6;
    expect(changes).toBe(2);

    v1.magnitude = 10;
    expect(changes).toBe(3);

    v1.angleX = 0;
    expect(changes).toBe(4);
    expect(v1.angleX).toBeCloseTo(0);

    v1.angleY = 0;
    expect(changes).toBe(5);
    expect(v1.angleY).toBeCloseTo(0);

    const v2 = new ArrayProxyVec2([0, 0], 0, 0, { defaultValue: [7, 8] });
    expect(v2.xy).toEqual([7, 8]);

    const v3 = new ArrayProxyVec2([0, 0], 0, 0, { defaultValue: new Float32Array([9, 10]) });
    expect(v3.xy).toEqual([9, 10]);
  });
});
