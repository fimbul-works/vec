import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/write-2d.js";

/**
 * Creates a frozen, immutable `Vec2Like` from any 2D vector-like value.
 * @param v - Input vector.
 * @returns A frozen `Readonly<Vec2>`.
 */
export function immutable2D(v: Vec2DLike): Readonly<Vec2Like> {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  return Object.freeze(write2D(vx, vy));
}
