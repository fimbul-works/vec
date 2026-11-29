import type { Vec4DLike } from "./types.js";

/**
 * Calculates the Manhattan distance between two 4D vectors.
 * @param a - First vector.
 * @param b - Second vector.
 * @returns Manhattan distance.
 */
export function distanceManhattan4D(a: Vec4DLike, b: Vec4DLike): number {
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
  return Math.abs(bx - ax) + Math.abs(by - ay) + Math.abs(bz - az) + Math.abs(bw - aw);
}
