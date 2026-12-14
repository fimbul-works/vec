import type { Vec3DLike, Vec3Like } from "./types.js";
import { write3D } from "./utils/write-3d.js";

/**
 * Creates a 3D vector from cylindrical coordinates `(r, phi, z)`.
 * @param r - Radial distance in the xy-plane.
 * @param phi - Azimuthal angle in radians.
 * @param z - Height along the z-axis.
 * @returns A new `Vec3Like`.
 */
export function fromCylindricalCoords3D(r: number, phi: number, z: number): Vec3Like;
/**
 * Writes a 3D vector computed from cylindrical coordinates `(r, phi, z)` into `out`.
 * @param r - Radial distance in the xy-plane.
 * @param phi - Azimuthal angle in radians.
 * @param z - Height along the z-axis.
 * @param out - Target vector to receive the result.
 * @returns The `out` vector.
 */
export function fromCylindricalCoords3D<TOut extends Vec3DLike>(r: number, phi: number, z: number, out: TOut): TOut;
/**
 * Creates a 3D vector from cylindrical coordinates `(r, phi, z)`.
 * @param r - Radial distance in the xy-plane.
 * @param phi - Azimuthal angle in radians.
 * @param z - Height along the z-axis.
 * @param out - Optional target vector to receive the result.
 * @returns The destination when supplied, or a new vector containing the result.
 */
export function fromCylindricalCoords3D<TOut extends Vec3DLike>(
  r: number,
  phi: number,
  z: number,
  out?: TOut,
): Vec3Like | TOut {
  return write3D(r * Math.cos(phi), r * Math.sin(phi), z, out);
}
