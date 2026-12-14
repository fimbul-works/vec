import type { Vec2DLike, Vec2Like } from "./types.js";
import { write2D } from "./utils/index.js";

/**
 * Rotates a 2D point counter-clockwise around an arbitrary `axis` point by `phi` radians.
 * @param v - Point to rotate.
 * @param phi - Rotation angle in radians.
 * @param axis - Pivot point to rotate around.
 * @returns A new `Vec2Like` containing the rotated point.
 */
export function rotateAround2D(v: Vec2DLike, phi: number, axis: Vec2DLike): Vec2Like;
/**
 * Rotates a 2D point counter-clockwise around an arbitrary `axis` point by `phi` radians, writing into `out`.
 * @param v - Point to rotate.
 * @param phi - Rotation angle in radians.
 * @param axis - Pivot point to rotate around.
 * @param out - Target vector to receive the rotated point.
 * @returns The `out` vector.
 */
export function rotateAround2D<TOut extends Vec2DLike>(v: Vec2DLike, phi: number, axis: Vec2DLike, out: TOut): TOut;
/**
 * Rotates a 2D point counter-clockwise around an arbitrary `axis` point by `phi` radians.
 * @param v - Point to rotate.
 * @param phi - Rotation angle in radians.
 * @param axis - Pivot point to rotate around.
 * @param out - Optional target vector to receive the rotated point.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function rotateAround2D<TOut extends Vec2DLike>(
  v: Vec2DLike,
  phi: number,
  axis: Vec2DLike,
  out?: TOut,
): Vec2Like | TOut {
  let vx: number;
  let vy: number;
  let ax: number;
  let ay: number;
  if ("x" in v) {
    ({ x: vx, y: vy } = v);
  } else {
    vx = v[0];
    vy = v[1];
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
  return write2D(dx * c - dy * s + ax, dx * s + dy * c + ay, out);
}
