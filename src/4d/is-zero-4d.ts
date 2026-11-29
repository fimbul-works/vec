import type { Vec4DLike } from "./types.js";

/**
 * Checks if a 4D vector is strictly zero `(0, 0, 0, 0)`.
 * @param v - Input vector.
 * @returns `true` if all components are `0`, `false` otherwise.
 */
export function isZero4D(v: Vec4DLike): boolean {
  let vx: number;
  let vy: number;
  let vz: number;
  let vw: number;
  if ("x" in v) {
    ({ x: vx, y: vy, z: vz, w: vw } = v);
  } else {
    vx = v[0];
    vy = v[1];
    vz = v[2];
    vw = v[3];
  }
  return vx === 0 && vy === 0 && vz === 0 && vw === 0;
}
