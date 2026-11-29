import type { Vec2 } from "./classes/vec2.js";
import type { Vec2DLike } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Reflects a 2D vector across a normalized `normal` vector.
 * @param v - Vector to reflect.
 * @param normal - Normalized normal vector to reflect across.
 * @returns A new `Vec2` containing the reflected vector.
 */
export function reflect2D(v: Vec2DLike, normal: Vec2DLike): Vec2;
/**
 * Reflects a 2D vector across a normalized `normal` vector and writes the result into `out`.
 * @param v - Vector to reflect.
 * @param normal - Normalized normal vector to reflect across.
 * @param out - Target vector to receive the reflected vector.
 * @returns The `out` vector.
 */
export function reflect2D<TOut extends Vec2DLike>(v: Vec2DLike, normal: Vec2DLike, out: TOut): TOut;
export function reflect2D<TOut extends Vec2DLike>(v: Vec2DLike, normal: Vec2DLike, out?: TOut): Vec2 | TOut {
  let vx: number;
  let vy: number;
  let nx: number;
  let ny: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  if ("x" in normal) {
    ({ x: nx, y: ny } = normal);
  } else {
    nx = normal[0];
    ny = normal[1];
  }
  const d = 2 * (vx * nx + vy * ny);
  return write2D(vx - d * nx, vy - d * ny, out);
}
