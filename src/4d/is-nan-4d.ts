import type { Vec4DLike } from "./types.js";

/**
 * Checks if a 4D vector has any `NaN` component.
 * @param v - Input vector.
 * @returns `true` if any component is `NaN`, `false` otherwise.
 */
export function isNaN4D(v: Vec4DLike): boolean {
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
  return Number.isNaN(vx) || Number.isNaN(vy) || Number.isNaN(vz) || Number.isNaN(vw);
}
