import { Vec2 } from "./classes/vec2.js";
import type { Vec2DLike } from "./types.js";

/**
 * Creates a frozen, immutable `Vec2` from any 2D vector-like value.
 * @param v - Input vector.
 * @returns A frozen `Readonly<Vec2>`.
 */
export function immutable2D(v: Vec2DLike): Readonly<Vec2> {
  let vx: number;
  let vy: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
  }
  return Object.freeze(new Vec2(vx, vy));
}
