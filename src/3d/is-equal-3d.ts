import type { Vec3DLike } from "./types.js";

/**
 * Checks if two 3D vectors have strictly equal components.
 * @param a - First vector.
 * @param b - Second vector.
 * @returns `true` if `a` and `b` are strictly equal, `false` otherwise.
 */
export function isEqual3D(a: Vec3DLike, b: Vec3DLike): boolean {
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
  return ax === bx && ay === by && az === bz;
}
