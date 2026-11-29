import type { Vec4DLike } from "./types.js";

/**
 * Calculates the angle between two 4D vectors in radians.
 * @param a - First vector.
 * @param b - Second vector.
 * @returns Angle between the vectors in radians in the range `[0, π]`.
 */
export function angleBetween4D(a: Vec4DLike, b: Vec4DLike): number {
  let ax: number;
  let ay: number;
  let az: number;
  let aw: number;
  let bx: number;
  let by: number;
  let bz: number;
  let bw: number;
  if ("x" in a) {
    ({ x: ax, y: ay, z: az, w: aw } = a);
  } else {
    ax = a[0];
    ay = a[1];
    az = a[2];
    aw = a[3];
  }
  if ("x" in b) {
    ({ x: bx, y: by, z: bz, w: bw } = b);
  } else {
    bx = b[0];
    by = b[1];
    bz = b[2];
    bw = b[3];
  }
  const denom = Math.sqrt((ax * ax + ay * ay + az * az + aw * aw) * (bx * bx + by * by + bz * bz + bw * bw));
  if (denom === 0) return 0;
  let cos = (ax * bx + ay * by + az * bz + aw * bw) / denom;
  if (cos > 1) cos = 1;
  else if (cos < -1) cos = -1;
  return Math.acos(cos);
}
