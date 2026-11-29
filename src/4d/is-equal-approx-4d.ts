import type { Vec4DLike } from "./types.js";

/**
 * Compares two 4D vectors within an epsilon tolerance per component.
 * @param a - First vector.
 * @param b - Second vector.
 * @param epsilon - Maximum component-wise difference allowed (default: `Number.EPSILON`).
 * @returns `true` if the vectors are approximately equal, `false` otherwise.
 */
export function isEqualApprox4D(a: Vec4DLike, b: Vec4DLike, epsilon: number = Number.EPSILON): boolean {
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
  return (
    Math.abs(ax - bx) <= epsilon &&
    Math.abs(ay - by) <= epsilon &&
    Math.abs(az - bz) <= epsilon &&
    Math.abs(aw - bw) <= epsilon
  );
}
