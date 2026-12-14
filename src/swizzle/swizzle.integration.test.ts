import { expect, test, vi } from "vitest";
import {
  ArrayProxyVec2,
  GLArrayProxyVec4,
  GLProxyVec2,
  GLVec3,
  getSwizzle,
  ProxyVec2,
  setSwizzle,
  Vec2,
  Vec3,
} from "../index.js";

test("reads canonical positions across vector representations", () => {
  const source = new Float32Array([3, 5]);
  const proxy = new ProxyVec2(
    () => 3,
    () => 5,
    vi.fn(),
    vi.fn(),
  );
  const glProxy = new GLProxyVec2(
    () => 3,
    () => 5,
    vi.fn(),
    vi.fn(),
  );
  for (const value of [
    { x: 3, y: 5 },
    new Vec2(3, 5),
    proxy,
    glProxy,
    new ArrayProxyVec2([0, 3, 0, 5], 1, 1),
    source,
    new Float64Array(source),
  ]) {
    expect(getSwizzle(value, "ts")).toEqual(new Vec2(5, 3));
  }
  expect(getSwizzle(new GLVec3(1, 2, 3), "bbg")).toEqual(new Vec3(3, 3, 2));
});

test("composes public helpers with an interleaved destination and batches notifications", () => {
  const backing = [1, 0, 2, 0, 3, 0, 4];
  const onChange = vi.fn();
  const destination = new GLArrayProxyVec4(backing, 0, 1, { onChange });
  const extracted = getSwizzle(destination, "qs");

  expect(setSwizzle(extracted, "gr", destination)).toBe(destination);
  expect(backing).toEqual([1, 0, 4, 0, 3, 0, 4]);
  expect(onChange).toHaveBeenCalledExactlyOnceWith(destination);

  expect(getSwizzle(extracted, "xxyy", destination)).toBe(destination);
  expect(backing).toEqual([4, 0, 4, 0, 1, 0, 1]);
  expect(onChange).toHaveBeenCalledTimes(2);
});

test("the GL entry point exports swizzle helpers and uses GL constructors at every width", async () => {
  const { GLVec2, GLVec3, GLVec4, getSwizzle, setSwizzle } = await import("../index.gl.js");
  const source = new GLVec4(1, 2, 3, 4);
  expect(getSwizzle(source, "ar")).toEqual(new GLVec2(4, 1));
  expect(getSwizzle(source, "qsp")).toEqual(new GLVec3(4, 1, 3));
  expect(getSwizzle(source, "abgr")).toEqual(new GLVec4(4, 3, 2, 1));
  expect(setSwizzle([8, 9], "qs", source)).toBe(source);
  expect(source.rgba).toEqual([9, 2, 3, 8]);
});
