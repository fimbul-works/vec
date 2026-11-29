import type { Vec3DLike } from "./types.js";

/**
 * Calculates the Chebyshev distance between two 3D vectors.
 * @param a - First vector.
 * @param b - Second vector.
 * @returns Chebyshev distance.
 */
export function distanceChebyshev3D(a: Vec3DLike, b: Vec3DLike): number {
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
  const absX = Math.abs(ax - bx);
  const absY = Math.abs(ay - by);
  const absZ = Math.abs(az - bz);
  return absX >= absY && absX >= absZ ? absX : absY >= absZ ? absY : absZ;
}
