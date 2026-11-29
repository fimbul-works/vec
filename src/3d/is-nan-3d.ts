import type { Vec3DLike } from "./types.js";

/**
 * Checks if a 3D vector has any `NaN` component.
 * @param v - Input vector.
 * @returns `true` if any component is `NaN`, `false` otherwise.
 */
export function isNaN3D(v: Vec3DLike): boolean {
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
  return Number.isNaN(vx) || Number.isNaN(vy) || Number.isNaN(vz);
}
