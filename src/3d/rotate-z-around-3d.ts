import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Rotates a 3D point around an axis parallel to the z-axis passing through `axis` by `phi` radians.
 * @param v - Point to rotate.
 * @param phi - Rotation angle in radians.
 * @param axis - Pivot point to rotate around.
 * @returns A new `Vec3Like` containing the rotated point.
 */
export function rotateZAround3D(v: Vec3DLike, phi: number, axis: Vec3DLike): Vec3Like;
/**
 * Rotates a 3D point around an axis parallel to the z-axis passing through `axis` by `phi` radians, writing into `out`.
 * @param v - Point to rotate.
 * @param phi - Rotation angle in radians.
 * @param axis - Pivot point to rotate around.
 * @param out - Target vector to receive the rotated point.
 * @returns The `out` vector.
 */
export function rotateZAround3D<TOut extends Vec3DLike>(v: Vec3DLike, phi: number, axis: Vec3DLike, out: TOut): TOut;
/**
 * Rotates a 3D point around an axis parallel to the z-axis passing through `axis` by `phi` radians.
 * @param v - Point to rotate.
 * @param phi - Rotation angle in radians.
 * @param axis - Pivot point to rotate around.
 * @param out - Optional target vector to receive the rotated point.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function rotateZAround3D<TOut extends Vec3DLike>(
  v: Vec3DLike,
  phi: number,
  axis: Vec3DLike,
  out?: TOut,
): Vec3Like | TOut {
  let vx: number;
  let vy: number;
  let vz: number;
  let ax: number;
  let ay: number;
  if ("x" in v) {
    ({ x: vx, y: vy, z: vz } = v);
  } else {
    vx = v[0];
    vy = v[1];
    vz = v[2];
  }
  if ("x" in axis) {
    ({ x: ax, y: ay } = axis);
  } else {
    ax = axis[0];
    ay = axis[1];
  }
  const c = Math.cos(phi);
  const s = Math.sin(phi);
  const dx = vx - ax;
  const dy = vy - ay;
  return write3D(dx * c - dy * s + ax, dx * s + dy * c + ay, vz, out);
}
