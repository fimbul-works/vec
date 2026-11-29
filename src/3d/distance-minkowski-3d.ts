import type { Vec3DLike } from "./types.js";

/**
 * Calculates the Minkowski distance of order `p` between two 3D vectors.
 * @param a - First vector.
 * @param b - Second vector.
 * @param p - Order of the Minkowski distance.
 * @returns Minkowski distance.
 */
export function distanceMinkowski3D(a: Vec3DLike, b: Vec3DLike, p: number): number {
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
  return (Math.abs(ax - bx) ** p + Math.abs(ay - by) ** p + Math.abs(az - bz) ** p) ** (1 / p);
}
