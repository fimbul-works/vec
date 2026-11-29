import type { Vec3DLike } from "./types.js";

/**
 * Checks if a 3D vector is strictly zero `(0, 0, 0)`.
 * @param v - Input vector.
 * @returns `true` if all components are `0`, `false` otherwise.
 */
export function isZero3D(v: Vec3DLike): boolean {
  let vx: number;
  let vy: number;
  let vz: number;
  if ("x" in v) {
    ({ x: vx, y: vy, z: vz } = v);
  } else {
    vx = v[0];
    vy = v[1];
    vz = v[2];
  }
  return vx === 0 && vy === 0 && vz === 0;
}
