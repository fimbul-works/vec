import type { Vec4DLike } from "./types.js";

/**
 * Checks if a 4D vector has any infinite (`±Infinity`) component.
 * @param v - Input vector.
 * @returns `true` if any component is infinite, `false` otherwise.
 */
export function isInfinite4D(v: Vec4DLike): boolean {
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
  return (
    vx === Number.POSITIVE_INFINITY ||
    vx === Number.NEGATIVE_INFINITY ||
    vy === Number.POSITIVE_INFINITY ||
    vy === Number.NEGATIVE_INFINITY ||
    vz === Number.POSITIVE_INFINITY ||
    vz === Number.NEGATIVE_INFINITY ||
    vw === Number.POSITIVE_INFINITY ||
    vw === Number.NEGATIVE_INFINITY
  );
}
