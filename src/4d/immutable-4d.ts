import { Vec4 } from "./classes/vec4.js";
import type { Vec4DLike } from "./types.js";

/**
 * Creates a frozen, immutable `Vec4` from any 4D vector-like value.
 * @param v - Input vector.
 * @returns A frozen `Readonly<Vec4>`.
 */
export function immutable4D(v: Vec4DLike): Readonly<Vec4> {
  let vx: number;
  let vy: number;
  let vz: number;
  let vw: number;
  if ("x" in v) {
    ({ x: vx, y: vy, z: vz, w: vw } = v);
  } else {
    vx = v[0];
    vy = v[1];
    vz = v[2];
    vw = v[3];
  }
  return Object.freeze(new Vec4(vx, vy, vz, vw));
}
