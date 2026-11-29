import { describe, expect, test } from "vitest";
import { add2D } from "../add-2d.js";
import { Vec2 } from "./vec2.js";

describe("Vec2", () => {
  test("constructor variations", () => {
    const v0 = new Vec2();
    expect(v0.x).toBe(0);
    expect(v0.y).toBe(0);
    expect(v0.magnitude).toBe(0);

    const v1 = new Vec2(5);
    expect(v1.x).toBe(5);
    expect(v1.y).toBe(5);
    expect(v1.magnitude).toBeCloseTo(Math.sqrt(50));

    const v2 = new Vec2(3, 4);
    expect(v2.x).toBe(3);
    expect(v2.y).toBe(4);
    expect(v2.magnitude).toBe(5);
    expect(v2.magnitudeSq).toBe(25);
  });

  test("static factories zero and one", () => {
    const z = Vec2.zero();
    expect(z).toBeInstanceOf(Vec2);
    expect(z.xy).toEqual([0, 0]);

    const o = Vec2.one();
    expect(o).toBeInstanceOf(Vec2);
    expect(o.xy).toEqual([1, 1]);
    expect(o.magnitude).toBeCloseTo(Math.sqrt(2));
  });

  test("accessors, iteration, and serialization", () => {
    const v = new Vec2(3, 4);
    expect(v.xy).toEqual([3, 4]);
    v.xy = [6, 8];
    expect(v.x).toBe(6);
    expect(v.y).toBe(8);
    expect(v.magnitude).toBe(10);

    v.magnitude = 5;
    expect(v.x).toBeCloseTo(3);
    expect(v.y).toBeCloseTo(4);

    const zero = new Vec2(0, 0);
    zero.magnitude = 5;
    expect(zero.xy).toEqual([0, 0]);

    expect([...v]).toEqual([v.x, v.y]);
    expect(v.toObject()).toEqual({ x: v.x, y: v.y });
    expect(v.toJSON()).toEqual({ x: v.x, y: v.y });
    expect(v.toString()).toBe(`Vec2(${v.x}, ${v.y})`);
  });

  test("angleX and angleY getters and setters", () => {
    const v = new Vec2(1, 0);
    expect(v.angleX).toBeCloseTo(0);
    v.angleX = Math.PI / 2;
    expect(v.x).toBeCloseTo(0);
    expect(v.y).toBeCloseTo(1);
    expect(v.angleX).toBeCloseTo(Math.PI / 2);

    v.x = 0;
    v.y = -1;
    expect(v.angleX).toBeCloseTo((3 * Math.PI) / 2);

    const vy = new Vec2(0, 1);
    expect(vy.angleY).toBeCloseTo(0);
    vy.angleY = Math.PI / 2;
    expect(vy.x).toBeCloseTo(-1);
    expect(vy.y).toBeCloseTo(0);
  });

  test("apply mutates in place and returns this", () => {
    const v = new Vec2(1, 2);
    expect(v.apply(add2D, [3, 4])).toBe(v);
    expect(v.xy).toEqual([4, 6]);
  });
});
