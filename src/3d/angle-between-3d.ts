import type { Vec3DLike } from "./types.js";

/**
 * Calculates the angle between two 3D vectors in radians.
 * @param a - First vector.
 * @param b - Second vector.
 * @returns Angle between the vectors in radians in the range `[0, π]`.
 */
export function angleBetween3D(a: Vec3DLike, b: Vec3DLike): number {
  let ax: number;
  let ay: number;
  let az: number;
  let bx: number;
  let by: number;
  let bz: number;
  if ("x" in a) {
    ({ x: ax, y: ay, z: az } = a);
  } else {
    ax = a[0];
    ay = a[1];
    az = a[2];
  }
  if ("x" in b) {
    ({ x: bx, y: by, z: bz } = b);
  } else {
    bx = b[0];
    by = b[1];
    bz = b[2];
  }
  const denom = Math.sqrt((ax * ax + ay * ay + az * az) * (bx * bx + by * by + bz * bz));
  if (denom === 0) return 0;
  let cos = (ax * bx + ay * by + az * bz) / denom;
  if (cos > 1) cos = 1;
  else if (cos < -1) cos = -1;
  return Math.acos(cos);
}
