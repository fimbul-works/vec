import type { Vec3DLike } from "./types.js";

/**
 * Calculates the squared magnitude of a 3D vector.
 * @param v - Input vector.
 * @returns Squared magnitude of the vector.
 */
export function magnitudeSq3D(v: Vec3DLike): number {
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
  return vx * vx + vy * vy + vz * vz;
}
