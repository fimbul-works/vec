import { describe, expect, test } from "vitest";
import { add2D } from "../add-2d.js";
import { ProxyVec2 } from "./proxy-vec2.js";

function createCallbackProxy(initial: [number, number] = [0, 0]): {
  vec: ProxyVec2;
  backing: [number, number];
} {
  const backing: [number, number] = [...initial];
  const vec = new ProxyVec2(
    () => backing[0],
    () => backing[1],
    (x) => {
      backing[0] = x;
    },
    (y) => {
      backing[1] = y;
    },
  );
  return { vec, backing };
}

describe("ProxyVec2", () => {
  test("reads and writes through callbacks without magnitude caching", () => {
    const { vec, backing } = createCallbackProxy([3, 4]);
    expect(vec.x).toBe(3);
    expect(vec.y).toBe(4);
    expect(vec.magnitude).toBe(5);
    expect(vec.magnitudeSq).toBe(25);

    backing[0] = 6;
    backing[1] = 8;
    expect(vec.magnitude).toBe(10);
    expect(vec.magnitudeSq).toBe(100);

    vec.magnitude = 5;
    expect(backing[0]).toBeCloseTo(3);
    expect(backing[1]).toBeCloseTo(4);

    const zero = createCallbackProxy([0, 0]);
    zero.vec.magnitude = 5;
    expect(zero.backing).toEqual([0, 0]);

    vec.xy = [1, 0];
    expect(backing).toEqual([1, 0]);
    vec.angleX = Math.PI / 2;
    expect(backing[0]).toBeCloseTo(0);
    expect(backing[1]).toBeCloseTo(1);
    expect(vec.angleX).toBeCloseTo(Math.PI / 2);

    vec.angleY = Math.PI / 2;
    expect(backing[0]).toBeCloseTo(-1);
    expect(backing[1]).toBeCloseTo(0);
    expect(vec.angleY).toBeCloseTo(Math.PI / 2);

    vec.xy = [2, 5];
    expect([...vec]).toEqual([2, 5]);
    expect(vec.toObject()).toEqual({ x: 2, y: 5 });
    expect(vec.toJSON()).toEqual({ x: 2, y: 5 });
    expect(vec.toString()).toBe("ProxyVec2(2, 5)");
  });

  test("apply mutates through setters and returns this", () => {
    const { vec, backing } = createCallbackProxy([1, 2]);
    expect(vec.apply(add2D, { x: 4, y: 5 })).toBe(vec);
    expect(backing).toEqual([5, 7]);
  });
});
