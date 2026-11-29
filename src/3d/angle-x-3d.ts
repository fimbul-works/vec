import type { Vec3DLike } from "./types.js";

/**
 * Gets the angle between a 3D vector and the positive x-axis in radians.
 * @param v - Input vector.
 * @returns Angle in radians in the range `[0, π]`.
 */
export function angleX3D(v: Vec3DLike): number {
  let vx: number;
  let vy: number;
  let vz: number;
  if ("x" in v) {
    ({ x: vx, y: vy, z: vz } = v);
  } else {
    vx = v[0];
    vy = v[1];
    vz = v[2];
  }
  return Math.atan2(Math.sqrt(vy * vy + vz * vz), vx);
}
