import type { Vec4DLike } from "./types.js";

/**
 * Calculates the Chebyshev distance between two 4D vectors.
 * @param a - First vector.
 * @param b - Second vector.
 * @returns Chebyshev distance.
 */
export function distanceChebyshev4D(a: Vec4DLike, b: Vec4DLike): number {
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
  const absX = Math.abs(ax - bx);
  const absY = Math.abs(ay - by);
  const absZ = Math.abs(az - bz);
  const absW = Math.abs(aw - bw);
  return absX >= absY && absX >= absZ && absX >= absW
    ? absX
    : absY >= absZ && absY >= absW
      ? absY
      : absZ >= absW
        ? absZ
        : absW;
}
