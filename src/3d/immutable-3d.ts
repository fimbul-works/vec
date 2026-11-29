import { Vec3 } from "./classes/vec3.js";
import type { Vec3DLike } from "./types.js";

/**
 * Creates a frozen, immutable `Vec3` from any 3D vector-like value.
 * @param v - Input vector.
 * @returns A frozen `Readonly<Vec3>`.
 */
export function immutable3D(v: Vec3DLike): Readonly<Vec3> {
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
  return Object.freeze(new Vec3(vx, vy, vz));
}
