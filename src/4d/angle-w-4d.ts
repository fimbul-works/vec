import type { Vec4DLike } from "./types.js";

/**
 * Gets the angle between a 4D vector and the positive w-axis in radians.
 * @param v - Input vector.
 * @returns Angle in radians in the range `[0, π]`.
 */
export function angleW4D(v: Vec4DLike): number {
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
  return Math.atan2(Math.sqrt(vx * vx + vy * vy + vz * vz), vw);
}
