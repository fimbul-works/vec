import type { Vec3DLike } from "./types.js";

/**
 * Compares two 3D vectors within an epsilon tolerance per component.
 * @param a - First vector.
 * @param b - Second vector.
 * @param epsilon - Maximum component-wise difference allowed (default: `Number.EPSILON`).
 * @returns `true` if the vectors are approximately equal, `false` otherwise.
 */
export function isEqualApprox3D(a: Vec3DLike, b: Vec3DLike, epsilon: number = Number.EPSILON): boolean {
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
  return Math.abs(ax - bx) <= epsilon && Math.abs(ay - by) <= epsilon && Math.abs(az - bz) <= epsilon;
}
