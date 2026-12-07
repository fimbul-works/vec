import { describe, expect, test } from "vitest";
import { angleY2D } from "./angle-y-2d.js";
import { ArrayProxyVec2 } from "./classes/array-proxy-vec2.js";
import { ProxyVec2 } from "./classes/proxy-vec2.js";
import { Vec2 } from "./classes/vec2.js";
import { magnitude2D } from "./magnitude-2d.js";
import { setAngleY2D } from "./set-angle-y-2d.js";
import type { Vec2DLike } from "./types.js";

describe("setAngleY2D", () => {
  test("sets angle relative to positive y-axis across all quadrants while preserving magnitude", () => {
    const angles = [
      0,
      Math.PI / 4,
      Math.PI / 2,
      (3 * Math.PI) / 4,
      Math.PI,
      (5 * Math.PI) / 4,
      (3 * Math.PI) / 2,
      (7 * Math.PI) / 4,
    ];

    for (const phi of angles) {
      const res = setAngleY2D([3, 4], phi);
      expect(res).toBeInstanceOf(Vec2);
      expect(res.x).toBeCloseTo(-5 * Math.sin(phi));
      expect(res.y).toBeCloseTo(5 * Math.cos(phi));
      expect(magnitude2D(res)).toBeCloseTo(5);
      expect(angleY2D(res)).toBeCloseTo(phi);
    }

    const zero = setAngleY2D([0, 0], Math.PI / 3);
    expect(zero.x).toBeCloseTo(0);
    expect(zero.y).toBeCloseTo(0);
  });

  test("supports all Vec2DLike inputs, explicit out, aliasing, and .apply()", () => {
    let px = 3;
    let py = 4;
    const inputs: Vec2DLike[] = [
      new Vec2(3, 4),
      new ProxyVec2(
        () => px,
        () => py,
        (x) => {
          px = x;
        },
        (y) => {
          py = y;
        },
      ),
      new ArrayProxyVec2([3, 4], 0, 0),
      { x: 3, y: 4 },
      [3, 4],
      new Float32Array([3, 4]),
      new Float64Array([3, 4]),
    ];

    for (const input of inputs) {
      const res = setAngleY2D(input, Math.PI / 2);
      expect(res.x).toBeCloseTo(-5);
      expect(res.y).toBeCloseTo(0);
    }

    const out = { x: 0, y: 0 };
    expect(setAngleY2D([3, 4], Math.PI, out)).toBe(out);
    expect(out.x).toBeCloseTo(0);
    expect(out.y).toBeCloseTo(-5);

    const v = new Vec2(3, 4);
    expect(setAngleY2D(v, (3 * Math.PI) / 2, v)).toBe(v);
    expect(v.x).toBeCloseTo(5);
    expect(v.y).toBeCloseTo(0);

    expect(v.apply(setAngleY2D, Math.PI / 4)).toBe(v);
    expect(v.x).toBeCloseTo(-5 * Math.sin(Math.PI / 4));
    expect(v.y).toBeCloseTo(5 * Math.cos(Math.PI / 4));
  });
});
