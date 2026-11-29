import type { Vec4DLike } from "./types.js";

/**
 * Calculates the Minkowski distance of order `p` between two 4D vectors.
 * @param a - First vector.
 * @param b - Second vector.
 * @param p - Order of the Minkowski distance.
 * @returns Minkowski distance.
 */
export function distanceMinkowski4D(a: Vec4DLike, b: Vec4DLike, p: number): number {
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
  return (Math.abs(ax - bx) ** p + Math.abs(ay - by) ** p + Math.abs(az - bz) ** p + Math.abs(aw - bw) ** p) ** (1 / p);
}
