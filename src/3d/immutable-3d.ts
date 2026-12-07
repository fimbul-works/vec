import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Creates a frozen, immutable `Vec3Like` from any 3D vector-like value.
 * @param v - Input vector.
 * @returns A frozen `Readonly<Vec3>`.
 */
export function immutable3D(v: Vec3DLike): Readonly<Vec3Like> {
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
  return Object.freeze(write3D(vx, vy, vz));
}
