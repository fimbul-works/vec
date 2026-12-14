import { describe, expect, expectTypeOf, test, vi } from "vitest";
import { ArrayProxyVec2 } from "../2d/classes/array-proxy-vec2.js";
import { ArrayProxyVec3 } from "../3d/classes/array-proxy-vec3.js";
import { ProxyVec3 } from "../3d/classes/proxy-vec3.js";
import { Vec3 } from "../3d/classes/vec3.js";
import { GLArrayProxyVec4 } from "../4d/classes/gl-array-proxy-vec4.js";
import { setSwizzle } from "./set-swizzle.js";

describe("setSwizzle", () => {
  test("writes canonical source components into named destinations", () => {
    const out = { x: 1, y: 2, z: 3, w: 4 };
    expect(setSwizzle([8, 9], "wy", out)).toBe(out);
    expect(out).toEqual({ x: 1, y: 9, z: 3, w: 8 });
    setSwizzle(new Vec3(5, 6, 7), "bgr", out);
    expect(out).toEqual({ x: 7, y: 6, z: 5, w: 8 });
    setSwizzle([1, 2, 3, 4], "qpts", out);
    expect(out).toEqual({ x: 4, y: 3, z: 2, w: 1 });
  });

  test("snapshots in-place writes and overlapping array views", () => {
    const tuple: [number, number] = [2, 7];
    expect(setSwizzle(tuple, "yx", tuple)).toBe(tuple);
    expect(tuple).toEqual([7, 2]);

    const backing = new Float64Array([1, 2, 3, 4]);
    setSwizzle(backing.subarray(0, 3), "zxy", backing.subarray(1));
    expect([...backing]).toEqual([1, 2, 3, 1]);
  });

  test("uses one bulk notification for changed array-backed proxies and none for unchanged values", () => {
    const onChange = vi.fn();
    const backing = [1, 0, 2, 0, 3, 0, 4];
    const out = new GLArrayProxyVec4(backing, 0, 1, { onChange });
    setSwizzle([8, 9], "ag", out);
    expect(backing).toEqual([1, 0, 9, 0, 3, 0, 8]);
    expect(onChange).toHaveBeenCalledExactlyOnceWith(out);
    setSwizzle([8, 9], "ag", out);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  test("uses the bulk hook for two- and three-component destinations", () => {
    const onChange = vi.fn();
    const out2 = new ArrayProxyVec2([1, 2], 0, 0, { onChange });
    setSwizzle(out2, "yx", out2);
    expect(out2.xy).toEqual([2, 1]);
    expect(onChange).toHaveBeenCalledExactlyOnceWith(out2);

    onChange.mockClear();
    const out3 = new ArrayProxyVec3([1, 2, 3], 0, 0, { onChange });
    setSwizzle([8, 9], "zx", out3);
    expect(out3.xyz).toEqual([9, 2, 8]);
    expect(onChange).toHaveBeenCalledExactlyOnceWith(out3);
  });

  test("leaves unselected callback-backed components alone", () => {
    const setX = vi.fn();
    const setY = vi.fn();
    const setZ = vi.fn();
    const getY = vi.fn(() => 2);
    const out = new ProxyVec3(
      () => 1,
      getY,
      () => 3,
      setX,
      setY,
      setZ,
    );
    setSwizzle([8, 9], "zx", out);
    expect(setX).toHaveBeenCalledExactlyOnceWith(9);
    expect(setZ).toHaveBeenCalledExactlyOnceWith(8);
    expect(getY).not.toHaveBeenCalled();
    expect(setY).not.toHaveBeenCalled();
  });

  test("rejects invalid masks, source widths, and source components before writing", () => {
    const out = new Float32Array([1, 2, 3]);
    for (const keys of ["x", "xyzwx", "xx", "rr", "stt", "xr", "x_", "Xy", "xw", "xyz"]) {
      expect(() => setSwizzle([8, 9], keys, out)).toThrow();
    }
    expect(() => setSwizzle(new Float32Array([8, 9, 10]), "xy", out)).toThrow(RangeError);
    expect(() => setSwizzle([8, undefined as unknown as number], "xy", out)).toThrow(TypeError);
    expect([...out]).toEqual([1, 2, 3]);
  });
});

// Kept uncalled so invalid type examples are checked by TypeScript only.
function checkTypes(keys: string) {
  const out = { x: 0, y: 0, tag: true };
  expectTypeOf(setSwizzle([1, 2], keys, out)).toEqualTypeOf<typeof out>();
  expectTypeOf(setSwizzle([1, 2], "yx", out)).toEqualTypeOf<typeof out>();
  // @ts-expect-error Duplicate destination positions.
  setSwizzle([1, 2], "xx", out);
  // @ts-expect-error Unavailable destination component.
  setSwizzle([1, 2], "xz", out);
  // @ts-expect-error Source width differs from mask length.
  setSwizzle([1, 2, 3], "xy", out);
}
void checkTypes;
