import type { Vec4DLike } from "./types.js";

/**
 * Calculates the squared magnitude of a 4D vector.
 * @param v - Input vector.
 * @returns Squared magnitude of the vector.
 */
export function magnitudeSq4D(v: Vec4DLike): number {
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
  return vx * vx + vy * vy + vz * vz + vw * vw;
}
