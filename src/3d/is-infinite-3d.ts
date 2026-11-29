import type { Vec3DLike } from "./types.js";

/**
 * Checks if a 3D vector has any infinite (`±Infinity`) component.
 * @param v - Input vector.
 * @returns `true` if any component is infinite, `false` otherwise.
 */
export function isInfinite3D(v: Vec3DLike): boolean {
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
  return (
    vx === Number.POSITIVE_INFINITY ||
    vx === Number.NEGATIVE_INFINITY ||
    vy === Number.POSITIVE_INFINITY ||
    vy === Number.NEGATIVE_INFINITY ||
    vz === Number.POSITIVE_INFINITY ||
    vz === Number.NEGATIVE_INFINITY
  );
}
